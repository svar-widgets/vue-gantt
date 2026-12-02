import type { Component as VueComponent, DefineComponent } from "vue";
import { ContextMenu as BaseContextMenu } from "@svar-ui/vue-menu";
import { Toolbar as BaseToolbar } from "@svar-ui/vue-toolbar";
import { Editor as BaseEditor } from "@svar-ui/vue-editor";
import {
	HeaderMenu as BaseHeaderMenu,
	ICellProps as IGridCellProps,
	IHeaderCellProps as IGridHeaderCellProps,
	IHeaderCellConfig as IGridHeaderCellConfig,
	IColumnConfig as ITableColumn,
} from "@svar-ui/vue-grid";

import type {
	TMethodsConfig,
	IApi,
	IConfig,
	ITask,
	ILink,
	IResource,
	IGanttColumn,
	IResourceColumn,
	IResourceLoad,
	IResourceHistogramConfig,
	IResourceHistogramTooltip,
	ISCurveTooltip,
	TID,
} from "@svar-ui/gantt-store";

export * from "@svar-ui/gantt-store";
export { registerEditorItem } from "@svar-ui/vue-editor";

export declare const version: string;

export interface ILocatedTask {
	id: TID;
	node: Element;
}

export declare function locateTask(
	ev:
		| MouseEvent
		| DragEvent
		| { target?: EventTarget | null; clientY?: number },
	api?: IApi
): ILocatedTask | null;

export type IInnerApi = Pick<
	IApi,
	| "getReactiveState"
	| "getState"
	| "exec"
	| "on"
	| "detach"
	| "getTask"
	| "getTaskCalendar"
	| "getResourceCalendar"
	| "getCalendar"
	| "getTaskResources"
	| "getHistory"
	| "getLinkValidator"
>;

export interface IColumnConfig extends Omit<IGanttColumn, "header" | "editor"> {
	cell?: DefineComponent<ICellProps>;
	header?: TColumnHeaderConfig;
	editor?: ITableColumn["editor"] | false;
}

export interface ICellProps extends Omit<IGridCellProps, "api"> {
	api: IInnerApi;
}

export interface IHeaderCellProps extends Omit<IGridHeaderCellProps, "api"> {
	api: IInnerApi;
}

export interface IHeaderCellConfig extends Omit<IGridHeaderCellConfig, "cell"> {
	cell?: DefineComponent<IHeaderCellProps>;
}

export type TColumnHeaderConfig =
	| string
	| IHeaderCellConfig
	| (string | IHeaderCellConfig)[];

export declare const Gantt: VueComponent<
	{
		columns?: false | IColumnConfig[];
		taskTemplate?: VueComponent<{
			data: ITask;
			api: IInnerApi;
			onaction: (ev: {
				action: string;
				data: { [key: string]: any };
			}) => void;
		}>;
		readonly?: boolean;
		cellBorders?: "column" | "full";
		highlightTime?: (
			date: Date,
			unit: NonNullable<IConfig["lengthUnit"]>
		) => string;
		init?: (api: IApi) => void;
	} & Omit<IConfig, "columns"> &
		GanttActions<TMethodsConfig>
>;

export declare const HeaderMenu: VueComponent<
	InstanceType<typeof BaseHeaderMenu>["$props"] & {
		api?: IApi;
	}
>;

export declare const ContextMenu: VueComponent<
	InstanceType<typeof BaseContextMenu>["$props"] & {
		api?: IApi;
	}
>;

export declare const Toolbar: VueComponent<
	InstanceType<typeof BaseToolbar>["$props"] & {
		api?: IApi;
	}
>;

export declare const Editor: VueComponent<
	InstanceType<typeof BaseEditor>["$props"] & {
		api?: IApi;
	}
>;

type TooltipContentData =
	| { task: ITask; segmentIndex: number | null; violated?: boolean }
	| { constraint: ITask; violated?: boolean }
	| { link: ILink }
	| { rollup: ITask }
	| { resource: IResource }
	| { histogram: IResourceHistogramTooltip }
	| { sCurve: ISCurveTooltip }
	| { deadline: ITask };

export declare const Tooltip: VueComponent<{
	content?: VueComponent<{
		data: TooltipContentData;
	}>;
	api?: IApi;
}>;

export declare const ResourceLoad: VueComponent<{
	api?: IApi;
	columns?: false | IResourceColumn[];
	mode?: "utilization" | "histogram";
	histogram?: IResourceHistogramConfig;
	template?: (load: IResourceLoad) => string;
	draggableRows?: boolean | ((row: IResource) => boolean);
}>;

export declare const ConflictReport: VueComponent<{
	api?: IApi;
	onclose?: () => void;
}>;

export declare const Willow: VueComponent<{
	fonts?: boolean;
}>;

export declare const WillowDark: VueComponent<{
	fonts?: boolean;
}>;

/* get component events from store actions*/
type RemoveHyphen<S extends string> = S extends `${infer Head}-${infer Tail}`
	? `${Head}${RemoveHyphen<Tail>}`
	: S;

type EventName<K extends string> = `on${RemoveHyphen<K>}`;

export type GanttActions<TMethodsConfig extends Record<string, any>> = {
	[K in keyof TMethodsConfig as EventName<K & string>]?: (
		ev: TMethodsConfig[K]
	) => void;
} & {
	[key: `on${string}`]: (ev?: any) => void;
};
