export interface Source {
  source: string;
  content: string;
}

export interface ChatResponse {
  answer: string;
  sources: Source[];
}

const RAG_API_URL = "/api/chat";

export async function sendRagMessage(message: string): Promise<ChatResponse> {
  const response = await fetch(RAG_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.detail || `Server responded with status ${response.status}`
    );
  }

  const data = await response.json();
  return {
    answer: data.answer || "응답을 생성할 수 없습니다.",
    sources: data.sources || [],
  };
}
