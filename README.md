# System Performance Monitor Dashboard

A real-time performance monitoring dashboard built with ASP.NET Core Razor Pages (.NET 8), similar to Windows Task Manager.

## Features

### 📊 Real-Time Performance Metrics
- **CPU Usage** - Live CPU utilization monitoring
- **Memory Usage** - RAM consumption tracking
- **Disk Activity** - Disk usage percentage
- **Network Activity** - Network transfer rates

### 📈 Performance Charts
- Real-time CPU usage history graph (60-second rolling window)
- Real-time Memory usage history graph
- Interactive Chart.js visualizations with smooth animations

### 🖥️ Process Monitor
- Display of running processes with details:
  - Process Name
  - Process ID (PID)
  - CPU Usage %
  - Memory Usage (MB)
  - Status
- Top 20 processes sorted by memory usage
- Refresh button for manual updates

### 📋 System Information
- Operating System details
- Processor core count
- Total RAM
- System uptime
- Average CPU usage
- Peak memory usage
- Process and thread counts

## Technical Stack

- **Backend**: ASP.NET Core Razor Pages (.NET 8)
- **Frontend**: Bootstrap 5, Chart.js 4.4.0, Bootstrap Icons
- **Real-time Updates**: JavaScript fetch API (2-second refresh interval)
- **Styling**: Custom CSS with gradient metric cards

## File Structure

```
Pages/
├── Index.cshtml              - Main dashboard page
├── Index.cshtml.cs           - System information model
├── PerformanceData.cshtml    - API endpoint view
└── PerformanceData.cshtml.cs - Performance data API handler

wwwroot/
├── css/
│   └── site.css              - Dashboard styling
└── js/
    └── performance.js        - Real-time data fetching and chart updates
```

## How It Works

1. **Dashboard Page** (`Index.cshtml`) displays the UI with metric cards, charts, and process table
2. **Performance API** (`PerformanceData`) returns JSON with current system metrics
3. **JavaScript** (`performance.js`) fetches data every 2 seconds and updates:
   - Metric values
   - Chart data
   - Process table
4. **Chart.js** renders smooth animated line charts for CPU and memory history

## Running the Application

```bash
dotnet restore
dotnet run
```

Navigate to `https://localhost:[port]` to view the dashboard.

## Customization

- Adjust refresh interval in `performance.js` (currently 2000ms)
- Change max data points for charts (currently 60)
- Modify metric thresholds for warning/danger states
- Customize color gradients in CSS

## Notes

- Process CPU calculations use simulated values for demonstration
- Real production implementation would use PerformanceCounter or similar APIs
- Memory metrics use GC.GetGCMemoryInfo() for cross-platform compatibility
