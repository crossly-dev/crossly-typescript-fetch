import { ListWorkflowsItemSparkline, ListWorkflowsItemSparklineFromJSON, ListWorkflowsItemSparklineToJSON } from './ListWorkflowsItemSparkline.ts';
export interface ListWorkflowsItem {
	id: string;
	name: string;
	active: boolean;
	createdAt: string;
	updatedAt: string;
	description?: string | null;
	tags: Array<string>;
	lastRunAt?: string | null;
	/** Bumps on every save; a save names the version it edited (optimistic concurrency). */
	version: number;
	/**
	 * The surface that owns the graph ('offer-rules': an Inbox › Offers › Rules rule set compiles it). The canvas shows
	 * a managed workflow read-only and the api refuses graph saves to it; absent or null = drawn by the seller.
	 */
	managedBy?: string | null;
	/** Template the workflow was created from, for "update available" and analytics. */
	templateId?: string | null;
	lastRunStatus?: ListWorkflowsItemLastRunStatusEnum;
	/** Derived for list views: the trigger types and the node types in order. */
	triggerTypes: Array<string>;
	nodeTypes: Array<string>;
	runCount: number;
	legacyRef?: string | null;
	sparkline: Array<ListWorkflowsItemSparkline>;
}
export enum ListWorkflowsItemLastRunStatusEnum {
	Cancelled = 'cancelled',
	Failed = 'failed',
	Queued = 'queued',
	Running = 'running',
	Waiting = 'waiting',
	Succeeded = 'succeeded'
}
export function ListWorkflowsItemFromJSON(json: any): ListWorkflowsItem {
	return ListWorkflowsItemFromJSONTyped(json, false);
}
export function ListWorkflowsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'active': json['active'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'description': json['description'] ?? undefined,
		'tags': json['tags'],
		'lastRunAt': json['lastRunAt'] ?? undefined,
		'version': json['version'],
		'managedBy': json['managedBy'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
		'lastRunStatus': json['lastRunStatus'] ?? undefined,
		'triggerTypes': json['triggerTypes'],
		'nodeTypes': json['nodeTypes'],
		'runCount': json['runCount'],
		'legacyRef': json['legacyRef'] ?? undefined,
		'sparkline': ((json['sparkline'] as Array<any>).map(ListWorkflowsItemSparklineFromJSON)),
	};
}
export function ListWorkflowsItemToJSON(value?: ListWorkflowsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'active': value.active,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'description': value.description,
		'tags': value.tags,
		'lastRunAt': value.lastRunAt,
		'version': value.version,
		'managedBy': value.managedBy,
		'templateId': value.templateId,
		'lastRunStatus': value.lastRunStatus,
		'triggerTypes': value.triggerTypes,
		'nodeTypes': value.nodeTypes,
		'runCount': value.runCount,
		'legacyRef': value.legacyRef,
		'sparkline': ((value.sparkline as Array<any>).map(ListWorkflowsItemSparklineToJSON)),
	};
}
