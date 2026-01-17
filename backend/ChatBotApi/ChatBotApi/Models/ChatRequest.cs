namespace ChatBotApi.Models;

public class ChatRequest
{
    public string? ChatId { get; set; }
    public List<ChatMessage> Messages { get; set; } = new();
    public AIConfig Config { get; set; } = new();
}
