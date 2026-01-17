using ChatBotApi.Models;

namespace ChatBotApi.Interfaces;

public interface IChatHistoryService
{
    Task<List<ChatSession>> GetAllSessionsAsync();
    Task<ChatSession?> GetSessionAsync(string id);
    Task<ChatSession> CreateSessionAsync(string? title = null);
    Task<ChatSession> UpdateSessionAsync(string id, List<ChatMessage> messages, string? title = null);
    Task<bool> DeleteSessionAsync(string id);
    Task<string> GenerateTitleAsync(List<ChatMessage> messages);
    Task<List<ChatSession>> SearchSessionsAsync(string query);
}
