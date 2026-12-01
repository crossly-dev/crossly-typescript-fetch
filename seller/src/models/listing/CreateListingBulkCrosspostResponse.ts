import { exists } from '../../runtime.ts';
import { CreateListingBulkCrosspostResponseRefused, CreateListingBulkCrosspostResponseRefusedFromJSON, CreateListingBulkCrosspostResponseRefusedToJSON } from './CreateListingBulkCrosspostResponseRefused.ts';
import { CreateListingBulkCrosspostResponseSchedule, CreateListingBulkCrosspostResponseScheduleFromJSON, CreateListingBulkCrosspostResponseScheduleToJSON } from './CreateListingBulkCrosspostResponseSchedule.ts';
export interface CreateListingBulkCrosspostResponse {
	refused?: CreateListingBulkCrosspostResponseRefused | null;
	schedule?: CreateListingBulkCrosspostResponseSchedule | null;
	message: string;
	bulkJobId?: string | null;
}
export function CreateListingBulkCrosspostResponseFromJSON(json: any): CreateListingBulkCrosspostResponse {
	return CreateListingBulkCrosspostResponseFromJSONTyped(json, false);
}
export function CreateListingBulkCrosspostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostResponse {
	if (json == null) return json;
	return {
		'refused': !exists(json, 'refused') ? undefined : CreateListingBulkCrosspostResponseRefusedFromJSON(json['refused']),
		'schedule': !exists(json, 'schedule') ? undefined : CreateListingBulkCrosspostResponseScheduleFromJSON(json['schedule']),
		'message': json['message'],
		'bulkJobId': json['bulkJobId'] ?? undefined,
	};
}
export function CreateListingBulkCrosspostResponseToJSON(value?: CreateListingBulkCrosspostResponse | null): any {
	if (value == null) return value;
	return {
		'refused': CreateListingBulkCrosspostResponseRefusedToJSON(value.refused),
		'schedule': CreateListingBulkCrosspostResponseScheduleToJSON(value.schedule),
		'message': value.message,
		'bulkJobId': value.bulkJobId,
	};
}
