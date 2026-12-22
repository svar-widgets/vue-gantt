## 2.8.6

### Fixes

-   Milestones can be placed on days off when edited, dragged or added, or when their calendar changes
-   Milestone dates are shifted by one day in `inclusiveEnd` mode
-   Editor tabs and the close button are missing in read-only mode
-   Dates land a day early in timezones west of UTC and at UTC+13/+14
-   Working days on daylight saving days are counted one short
-   Scale cells and dragged task bars are misaligned after a daylight saving day
-   Team load percentage is 0 or measured on the previous day in timezones west of UTC

## 2.8.5

### Fixes

-   ResourceLoad doesn't follow the horizontal scroll of the Gantt chart
-   Scroll position is lost after zooming out
-   A grid cell loses focus after inline editing

## 2.8.4

### Fixes

-   Reloading tasks doesn't clear the selection
-   Summary progress inside a collapsed branch stays stale when `inactiveTasks` is toggled
-   Month boundary jumps inside the week while zooming
-   Gantt and ResourceLoad scales desync while zooming
-   Context menu actions include the selected placeholder row
-   Tasks text is selected by the browser while dragging tasks in Safari
-   Finish-side links with positive lag finish one working day late
-   No spacing between the Editor top bar and its content
-   The Copy toolbar button shows "Ctrl+V" as its hotkey
-   Custom grid cells and header cells get the Grid api instead of the Gantt api
-   Imprecise type definitions for custom grid cells, grouping, `activeTask`, scroll modes and `schedule-tasks`

## 2.8.3

### Fixes

-   A custom cell in the editor config of the resources column is replaced by the default one
-   `highlightTime` type does not allow scale units other than "day" and "hour"
-   Store and data provider do not declare their runtime dependencies
-   `taskTemplate` is typed with the full `IApi`, while templates get only the inner api
-   Store types do not allow null for unscheduled task dates, segments and the `show-editor` / `filter-tasks` actions
-   `serialize()` returns a union of all collection types instead of the requested one
-   Locales package has no types

## 2.8.2

### Fixes

-   Unscheduled state is incorrect with auto summary conversions
-   Links are not redrawn after replacing data
-   Impossible to perform bulk open/close operations
-   Summary `autoConvert`: an empty summary stays when its last child is moved out
-   Summary `autoProgress`: progress is not shown after inactiveTasks is toggled
-   Critical path crashes with unscheduled tasks
-   Dragging a summary does not move the subtasks slack bars
-   Adding a task to a closed lazy branch does not load its other children

## 2.8.1

### Fixes

-   Editing a task outside the scheduling graph reschedules the project from its start
-   Undo after dragging a summary task does not restore its subtasks
-   The "Show conflicts" toolbar button is visible when there are no conflicts
-   Community version throws an error due to progress line undefined state

## 2.8.0

### New features

-   Inclusive end dates: end dates are shown as the last day of a task
-   Secondary grid panel to the right of the chart | PRO feature
-   Auto scheduling
    -   Faster auto scheduling and bulk updates | PRO feature
    -   Scheduling with all 4 link types | PRO feature
    -   Constraints | PRO feature
    -   Scheduling conflicts reporting UI | PRO feature
    -   Deadlines | PRO feature
    -   Inactive tasks | PRO feature
    -   Manually scheduled tasks | PRO feature
-   Timeline
    -   Progress line | PRO feature
    -   S-curve | PRO feature
-   Data operations
    -   Adding tasks via a placeholder row | PRO feature
    -   Moving tasks between groups by drag and drop | PRO feature
    -   Ability to add new tasks by drag-n-drop from outside components
    -   The `locateTask` helper to find the task under the pointer in drag-n-drop handlers
-   Resources
    -   Histogram mode of the Resource load chart | PRO feature
    -   Assigning resources by dragging them from the Resource load chart | PRO feature
    -   Scheduling tasks by resource calendars | PRO feature
    -   Export of resources and assignments | PRO feature
-   Support of multi-user editing (real-time updates)

### Updates

-   Simplified model of unscheduled tasks: removing the start date unschedules the task | PRO feature
-   Scheduling unscheduled tasks by drag-n-drop in the chart area | PRO feature
-   Preventing invalid links in the UI | PRO feature

### Fixes

-   Gantt fails to load projects with long task chains
-   Incorrect header height of collapsed grid
-   Filtering does not work for grouped tasks
-   Task updates incorrectly set `unscheduled` for summary tasks
-   Drag-n-drop between groups based on duration incorrectly changes `duration`
-   On load performance with state derivation and dates
-   Undo/redo with auto scheduling doesn't snap to dates correctly
-   Deleting branches with subtasks throws errors
-   A single edit is recorded as several undo steps
-   Summary task dates are stale after lazy load into a branch
-   Undo does not remove fields added by an edit
-   MS Project export ignores the `durationUnit` setting and treats hour durations as days
-   Link lag is lost during export to and import from MS Project
-   A task without its own dates takes them from its baseline on import from MS Project
-   Import from MS Project treats a single baseline with any number as the primary one
-   Task fields are exported to MS Project out of the MSPDI schema order
-   Trim inner fields and duplicated data from the export payload
-   Copying a task ignores link lag
-   Clearing link lag does not reschedule tasks
-   Split task segments are sometimes incorrect
-   Undo after auto-scheduling moves tasks that weren't part of the change
-   Provider debounce drops earlier partial task updates
-   Silent summary updates do not go to the server
-   Task update sends old dates after auto-scheduling
-   Assignments removed on a change to summary do not go to the server
-   Summary tasks are saved in the middle of task dragging
-   Stale state after executing "import-tasks" or prop changes
-   Zoom levels include custom scale units
-   Repeated `registerScaleUnit` duplicates the unit

## 2.7.4

### Fixes

-   Grid and chart rows get out of sync after indent / outdent operations

## 2.7.3

### Fixes

-   Setting link lag breaks task dates
-   Editor allows negative values for split tasks segments
-   Undoing "delete-task" action does not restore assignments for this task
-   The "copy-task" action does not copy task assignments
-   The `readonly` settings does not block grid inline editors
-   Initial auto scheduling pass is added to history and can be undone
-   Clipboard keeps ids of deleted tasks
-   Tasks after undo/redo with enabled autoscheduling don't snap to dates correctly
-   History is not reset when links, resources or assignments are replaced
-   History handlers are active after disabling undo/redo at run time
-   Undo/redo replay triggers auto scheduling
-   Context menu references the previous task
-   Copy and paste of parent branches duplicates child tasks
-   Grid cell padding are misaligned
-   Fonts cannot be fully switched off from theme settings

## 2.7.2

### Fixes

-   Toolbar and context menu fail to render when no locale is provided

## 2.7.1

### Fixes

-   Better performance with links rendering
-   Zoom cannot start from Resource load view
-   Auto scheduling and summary `autoProgress` trigger infinite loop
-   Focus on Grid header and body cells is lost / unstable
-   Undo of the "move-task" action doesn't work after task was moved to a different branch
-   Cell width gets a fractional value when scale start/end are set
-   Newly added task is not rendered correctly after update
-   `highlightTime` can be used only with day / hour minimal scale unit
-   Incorrect marker position when zooming out to year scale

## 2.7.0

### New features

- Resource management | PRO feature
  - Visualizing and assigning resources | PRO feature
  - Resource load chart | PRO feature
  - Resource assignment handling in the Go backend | PRO feature
  - Grouping tasks by resources | PRO feature
  - Individual calendars for resources | PRO feature
- Individual calendars for tasks | PRO feature
- Grouping tasks by any field | PRO feature
- WBS codes | PRO feature
- Enhanced Editor UI with tabs for details
- Tooltips for links

### Updates

- Calendar JSON definition for serialization | PRO feature
- Dynamic rendering of the timescale
- Enhanced Tooltip with detailed settings
- Sticky text in scale cells to ensure that it is always visible
- Improved auto scheduling with summary tasks | PRO feature

### Fixes

- Export of tasks with calendar shows incorrect dates
- Zooming and scrolling in long scales is too slow and crashes
- Tree markers are lost after clearing filters
- Excessive `render-data` calls on horizontal scrolling
- Hover area for links is too small

### Breaking changes

-   Calendar is defined not via explicit instance creation, but by plain config
-   Tooltip content receives `{ api, data }` instead of `{ task, segmentIndex }`

## 2.6.1

### Fixes

- Incorrect license info
- Error in MIT package

## 2.6.0

### Initial features

Provides all the same functionality as Svelte Gantt 2.6.2
