using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System.Diagnostics;

namespace PerformanceMonitor.Pages
{
    public class IndexModel : PageModel
    {
        private readonly ILogger<IndexModel> _logger;

        public IndexModel(ILogger<IndexModel> logger)
        {
            _logger = logger;
        }

        public SystemInformation SystemInfo { get; set; } = new SystemInformation();

        public void OnGet()
        {
            SystemInfo = new SystemInformation
            {
                OperatingSystem = Environment.OSVersion.ToString(),
                ProcessorCount = Environment.ProcessorCount,
                TotalMemoryGB = Math.Round(GC.GetGCMemoryInfo().TotalAvailableMemoryBytes / (1024.0 * 1024.0 * 1024.0), 2),
                ProcessCount = Process.GetProcesses().Length,
                Uptime = FormatUptime(Environment.TickCount64)
            };
        }

        private string FormatUptime(long ticks)
        {
            var uptime = TimeSpan.FromMilliseconds(ticks);
            return $"{uptime.Days}d {uptime.Hours}h {uptime.Minutes}m";
        }
    }

    public class SystemInformation
    {
        public string OperatingSystem { get; set; } = string.Empty;
        public int ProcessorCount { get; set; }
        public double TotalMemoryGB { get; set; }
        public int ProcessCount { get; set; }
        public string Uptime { get; set; } = string.Empty;
    }
}
