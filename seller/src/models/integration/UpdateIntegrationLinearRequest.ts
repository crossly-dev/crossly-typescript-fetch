import { exists } from '../../runtime.ts';
import { UpdateIntegrationLinearRequestEvents, UpdateIntegrationLinearRequestEventsFromJSON, UpdateIntegrationLinearRequestEventsToJSON } from './UpdateIntegrationLinearRequestEvents.ts';
export interface UpdateIntegrationLinearRequest {
	/** The team issues are filed in (null stops automatic issues). */
	teamId?: string | null;
	projectId?: string | null;
	labelIds?: Array<string>;
	events?: UpdateIntegrationLinearRequestEvents;
}
export function UpdateIntegrationLinearRequestFromJSON(json: any): UpdateIntegrationLinearRequest {
	return UpdateIntegrationLinearRequestFromJSONTyped(json, false);
}
export function UpdateIntegrationLinearRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationLinearRequest {
	if (json == null) return json;
	return {
		'teamId': json['teamId'] ?? undefined,
		'projectId': json['projectId'] ?? undefined,
		'labelIds': json['labelIds'] ?? undefined,
		'events': !exists(json, 'events') ? undefined : UpdateIntegrationLinearRequestEventsFromJSON(json['events']),
	};
}
export function UpdateIntegrationLinearRequestToJSON(value?: UpdateIntegrationLinearRequest | null): any {
	if (value == null) return value;
	return {
		'teamId': value.teamId,
		'projectId': value.projectId,
		'labelIds': value.labelIds,
		'events': UpdateIntegrationLinearRequestEventsToJSON(value.events),
	};
}
