import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON request body parser
  app.use(express.json());

  // API Proxy route to bypass CORS issues with the RAG FastAPI backend
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ detail: "Message is required" });
      }

      console.log(`Forwarding message to RAG API: "${message}"`);

      // Clean server-to-server POST request to the RAG API
      const response = await fetch("https://rag-api.j-jandy.com/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("FastAPI returned error response:", response.status);
        
        let detailMessage = "FastAPI returned an error";
        const isHTML = errorText.trim().startsWith("<!DOCTYPE html>") || errorText.includes("cf-error-details");
        
        if (response.status === 524) {
          detailMessage = `⏱️ **서버 응답 대기 시간 초과 (Cloudflare 524 Timeout)**

백엔드 AI 모델 서버가 답변을 제때 생성하지 못했습니다.

**예상되는 원인 및 검토 사항:**
1. **Ollama 모델 기동 중**: 처음 질문할 때, 로컬 PC/서버의 Ollama가 모델(\`${process.env.OLLAMA_MODEL || "qwen3.5:9b"}\`)을 하드디스크나 메모리로 로드하느라 시작 시간이 다소 걸릴 수 있습니다.
2. **시스템 리소스 제한**: 서버 리소스(CPU/GPU) 부족으로 텍스트 임베딩이나 LLM 추론 속도가 느려 응답 처리가 지연되고 있을 수 있습니다.

잠시 후에 다시 한번 메시지를 보내보시기 바랍니다.`;
        } else if (response.status === 521 || response.status === 522 || response.status === 523 || response.status === 502 || response.status === 503 || isHTML) {
          const errorCodeMatch = errorText.match(/Error code (\d+)/i) || errorText.match(/Cloudflare Error (\d+)/i);
          const detectedCode = errorCodeMatch ? errorCodeMatch[1] : response.status;
          
          detailMessage = `🔌 **API 서버 오프라인 또는 연결 실패 (상태 코드: ${detectedCode})**

현재 RAG API 서버(\`https://rag-api.j-jandy.com\`)가 꺼져 있거나 연결할 수 없는 상태입니다.

**예상되는 원인 및 검토 사항:**
1. **API 서버가 중지됨**: 백엔드 FastAPI/Uvicorn 서버(\`main.py\`)가 작동 중인지 확인해 주세요. (예: \`uvicorn main:app --port 8000\`)
2. **네트워크 및 라우팅 설정**: 도메인이 올바른 IP 주소를 가리키고 있는지, 방화벽이나 포트 포워딩 설정이 정상인지 점검해 주세요.`;
        } else {
          try {
            const errJson = JSON.parse(errorText);
            if (errJson && errJson.detail) {
              detailMessage = errJson.detail;
            }
          } catch {
            if (errorText) {
              detailMessage = errorText.substring(0, 1000); // safety cap
            }
          }
        }
        return res.status(response.status).json({ detail: detailMessage });
      }

      const data = await response.json();
      res.json(data);
    } catch (error: any) {
      console.error("Express proxy server error:", error);
      
      const errMsg = error.message || "";
      const detailMessage = `🔌 **API 서버 오프라인 또는 연결 실패**

정재영의 백엔드 RAG API 서버에 연결할 수 없습니다.

**오류 내용:** ${errMsg}

**예상되는 원인:**
- 백엔드 서버(\`main.py\`)가 작동 중이 아니거나 네트워크 연결이 끊어졌습니다. uvicorn 서버가 구동 중인지 확인해 주세요.`;

      res.status(500).json({ detail: detailMessage });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
