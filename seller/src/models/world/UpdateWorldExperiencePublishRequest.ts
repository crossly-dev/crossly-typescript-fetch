import { exists } from '../../runtime.ts';
import { UpdateWorldExperiencePublishRequestDetails, UpdateWorldExperiencePublishRequestDetailsFromJSON, UpdateWorldExperiencePublishRequestDetailsToJSON } from './UpdateWorldExperiencePublishRequestDetails.ts';
export interface UpdateWorldExperiencePublishRequest {
	details?: UpdateWorldExperiencePublishRequestDetails;
	ratingAnswers?: { [key: string]: any; };
	access?: string;
	moneyAcknowledged?: boolean;
}
export function UpdateWorldExperiencePublishRequestFromJSON(json: any): UpdateWorldExperiencePublishRequest {
	return UpdateWorldExperiencePublishRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePublishRequest {
	if (json == null) return json;
	return {
		'details': !exists(json, 'details') ? undefined : UpdateWorldExperiencePublishRequestDetailsFromJSON(json['details']),
		'ratingAnswers': json['ratingAnswers'] ?? undefined,
		'access': json['access'] ?? undefined,
		'moneyAcknowledged': json['moneyAcknowledged'] ?? undefined,
	};
}
export function UpdateWorldExperiencePublishRequestToJSON(value?: UpdateWorldExperiencePublishRequest | null): any {
	if (value == null) return value;
	return {
		'details': UpdateWorldExperiencePublishRequestDetailsToJSON(value.details),
		'ratingAnswers': value.ratingAnswers,
		'access': value.access,
		'moneyAcknowledged': value.moneyAcknowledged,
	};
}
