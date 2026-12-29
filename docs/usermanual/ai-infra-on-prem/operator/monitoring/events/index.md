# Alert Events

::: info Document Information
Version: v1.0
Updated: 2026-12-18
:::

## Feature Overview

| Item | Content |
| --- | --- |
| Applicable Role | Operator |
| Navigation Path | On-Prem > Operations > Alert Events |
| Page Route | `/powerone/monitor/events` |
| Managed Object | Regional health status, event calendar and annual trends, and detailed alert event records |

#### Beginner Explanation

Alert Events lets operators diagnose infrastructure anomalies across regions and timelines: filter by region, time granularity, and severity at the top, inspect peak incident windows via the calendar, event type breakdown, and annual trends in the middle, and review detailed records in the bottom table.

#### Terms Quick Reference

| Term | Description |
| --- | --- |
| Unresolved now | Number of alerts currently active and unresolved within the selected filter scope. |
| Severity breakdown | Distribution of alert events across severity levels (`Normal`, `Info`, `Warning`, `Critical`). |
| Incident duration | Total cumulative duration impacted by incident events within the selected reporting window. |
| Event status | Current lifecycle state of an alert event (such as active or resolved), used for filtering in the detail list. |

## Prerequisites

1. The current account has permission to access `On-Prem > Operations > Alert Events`.
2. At least one region and compute cluster have been onboarded; otherwise, no monitored objects appear in the event views.

## Page Description

The page is arranged from top to bottom into three areas: the filter and summary bar, the calendar and trend analytics section, and the detailed alert event table.

![Alert Events overview: top filters, summary cards, event calendar, and bottom event table](./images/alert-events-overview.png)

The figure shows the layout of Alert Events, including regional status cards, summary metrics, the event calendar, and the bottom event records table.

Key interface areas include:

- **Region and status cards**: Switch between `All regions` or select an individual region status card (such as `wuhan · Normal`) to narrow the investigation scope.
- **Time granularity and year controls**: Switch across `Calendar`, `Weekdays`, `Months`, and `Year` tabs, choose a year (for example `2026`), or click `Today` to jump back to the current date.
- **Severity filter strip**: Filter or inspect `Normal`, `Info`, `Warning`, and `Critical` badges alongside the `All event types` multi-select dropdown and `Reset filters` button.
- **Summary cards**: Display aggregate metrics for `Unresolved now`, `Today's events`, `Severity breakdown`, and `Incident duration`.
- **Calendar and trend panel**: Switch between `Calendar`, `Types`, and `Annual trends` on the left; inspect the 24-hour timeline (`00:00`–`24:00`) on the right for any selected date.

## Main Operations

### Filter Alert Events by Region, Time Window, and Event Type

1. Go to `On-Prem > Operations > Alert Events`.
2. Select a target region card at the top, or leave `All regions` selected for a global view.
3. Switch among `Calendar`, `Weekdays`, `Months`, or `Year` in the date bar, and click `Today` when needed to return to the current date.
4. Open `All event types` to filter by specific alert event categories, and review the `Normal`, `Info`, `Warning`, and `Critical` indicators.
5. Inspect `Unresolved now` and `Incident duration` in the summary cards, and click `Reset filters` to restore default filter selections.

### Inspect Event Details in the Bottom Table

1. Use the table filter controls at the bottom to filter by resource type, severity, and event status (`Reset filters` clears these table filters).
2. Review each event record across the 7 columns: `Severity`, `Event type`, `Associated resource`, `Event status`, `Associated regions`, `Time`, and `Actions`.
3. Use the `Actions` column to inspect event details or navigate to the affected resource.
4. When no alerts match, check the pagination bar (`Previous`, `Next`, and `10 / page`) or adjust the active filters.

## Parameter Quick Reference

### Query and Filters

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Region filter | No | Card selector | `All regions` | Filters summary metrics, calendar views, and event lists globally or by region. |
| Time granularity | No | Segmented tabs | `Calendar` | Switches across `Calendar`, `Weekdays`, `Months`, and `Year` views. |
| All event types | No | Multi-select | `0` | Filters statistics and calendar highlights by event category. |
| Resource type filter | No | Dropdown | `All resource types` | Filters detailed records in the bottom table by resource category. |
| Severity filter | No | Dropdown | `All severities` | Filters detailed records by alert severity level. |
| Status filter | No | Dropdown | `All statuses` | Filters detailed records by resolution status. |

### Existing Fields

| Field Name | Required | Field Type | Example | Description |
| --- | --- | --- | --- | --- |
| Severity | — | Read-only text | `Critical` | Alert severity level (`Normal`, `Info`, `Warning`, `Critical`). |
| Event type | — | Read-only text | `<event-type>` | Category name of the alert event that triggered. |
| Associated resource | — | Read-only text | `<resource-name>` | Cluster, node, or accelerator linked to the alert event. |
| Event status | — | Read-only text | `<status>` | Current lifecycle state such as active or resolved. |
| Associated regions | — | Read-only text | `wuhan` | Region where the associated resource resides. |
| Time | — | Read-only timestamp | `<timestamp>` | Timestamp when the event occurred or last updated. |
| Actions | — | Action entry | `Details` | Entry point to inspect event context or investigate related objects. |

## Pitfalls

- Switching among `Weekdays`, `Months`, and `Year` updates the aggregation scope of the calendar and annual trend views; stay in `Calendar` and select a specific day to inspect the 24-hour distribution.
- If summary cards show active events while the bottom list shows zero records, verify that the table-level filters for resource type, severity, and status are not overly restrictive and click `Reset filters`.

## Result Validation

| Check Item | Success Signal | If Abnormal |
| --- | --- | --- |
| Summary and calendar synchronization | Region or time filter updates immediately reflect across summary cards and calendar cells | Check network connectivity or click `Reset filters` and reload the page |
| Event detail list rendering | All 7 table columns appear cleanly and update when bottom filters are changed | Relax table filters or check cluster onboarding status on Clusters |

## FAQ

#### Summary Cards Show Events While the Detail Table Is Empty

**Symptom:**

Top summary cards report counts above 0, but the bottom event table displays no matching records.

**Possible Causes:**

- The bottom table filter bar restricts resource type, severity, or status.
- The selected date in the calendar panel does not overlap with the table filter scope.

**Resolution:**

1. Click `Reset filters` in the bottom filter bar to clear table-level constraints.
2. Verify the selected year and date cell before rechecking the table.

#### Calendar View and 24-Hour Timeline Show a Stale Date

**Symptom:**

After switching months or dimensions, the 24-hour timeline on the right still shows an earlier date.

**Possible Causes:**

- A specific date cell inside the calendar grid has not been clicked after changing scope.
- Chart data is still loading after switching views.

**Resolution:**

1. Click `Today` or select the target date cell in the calendar grid to refresh the 24-hour axis.
2. If the timeline still lags, refresh the page and check timezone settings in the top bar.

## Notes

- Alert Events is an analytical and diagnostic entry point; remediation actions must be performed on the target cluster, node, or workload pages.
- Do not expose internal IP addresses or host identifiers when sharing incident screenshots externally.

## Next Steps

1. Go to [Resource Monitoring](../resource/) to check real-time allocation and capacity across clusters, nodes, and accelerators.
2. Go to [Clusters](../../resource-pools/clusters/) to inspect affected cluster health and node details.
