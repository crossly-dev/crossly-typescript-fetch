import { CreateDetectedEventSimulateImpactResponseDataItemsBefore, CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON, CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON } from './CreateDetectedEventSimulateImpactResponseDataItemsBefore.ts';
import { CreateDetectedEventSimulateImpactResponseDataItemsRecorded, CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSON, CreateDetectedEventSimulateImpactResponseDataItemsRecordedToJSON } from './CreateDetectedEventSimulateImpactResponseDataItemsRecorded.ts';
export interface CreateDetectedEventSimulateImpactResponseDataItems {
	eventId: string;
	kind: string;
	platform: string;
	title?: string | null;
	createdAt: string;
	recorded: CreateDetectedEventSimulateImpactResponseDataItemsRecorded;
	before: CreateDetectedEventSimulateImpactResponseDataItemsBefore;
	after: CreateDetectedEventSimulateImpactResponseDataItemsBefore;
	changed: boolean;
}
export function CreateDetectedEventSimulateImpactResponseDataItemsFromJSON(json: any): CreateDetectedEventSimulateImpactResponseDataItems {
	return CreateDetectedEventSimulateImpactResponseDataItemsFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateImpactResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseDataItems {
	if (json == null) return json;
	return {
		'eventId': json['eventId'],
		'kind': json['kind'],
		'platform': json['platform'],
		'title': json['title'] ?? undefined,
		'createdAt': json['createdAt'],
		'recorded': CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSON(json['recorded']),
		'before': CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON(json['before']),
		'after': CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON(json['after']),
		'changed': json['changed'],
	};
}
export function CreateDetectedEventSimulateImpactResponseDataItemsToJSON(value?: CreateDetectedEventSimulateImpactResponseDataItems | null): any {
	if (value == null) return value;
	return {
		'eventId': value.eventId,
		'kind': value.kind,
		'platform': value.platform,
		'title': value.title,
		'createdAt': value.createdAt,
		'recorded': CreateDetectedEventSimulateImpactResponseDataItemsRecordedToJSON(value.recorded),
		'before': CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON(value.before),
		'after': CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON(value.after),
		'changed': value.changed,
	};
}
