namespace ChatBotApi.Models;

public class StreamChunk
{
    public string Content { get; set; } = string.Empty;
    public bool Done { get; set; }
}
