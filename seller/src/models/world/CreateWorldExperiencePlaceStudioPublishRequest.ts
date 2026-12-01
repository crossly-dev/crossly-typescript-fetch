import { exists } from '../../runtime.ts';
import { CreateWorldExperiencePlaceStudioPublishRequestDetails, CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSON, CreateWorldExperiencePlaceStudioPublishRequestDetailsToJSON } from './CreateWorldExperiencePlaceStudioPublishRequestDetails.ts';
export interface CreateWorldExperiencePlaceStudioPublishRequest {
	notes?: string;
	details?: CreateWorldExperiencePlaceStudioPublishRequestDetails;
	ratingAnswers?: { [key: string]: any; };
	access?: CreateWorldExperiencePlaceStudioPublishRequestAccessEnum;
}
export enum CreateWorldExperiencePlaceStudioPublishRequestAccessEnum {
	Private = 'private',
	Unlisted = 'unlisted',
	Public = 'public',
	Friends = 'friends'
}
export function CreateWorldExperiencePlaceStudioPublishRequestFromJSON(json: any): CreateWorldExperiencePlaceStudioPublishRequest {
	return CreateWorldExperiencePlaceStudioPublishRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioPublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioPublishRequest {
	if (json == null) return json;
	return {
		'notes': json['notes'] ?? undefined,
		'details': !exists(json, 'details') ? undefined : CreateWorldExperiencePlaceStudioPublishRequestDetailsFromJSON(json['details']),
		'ratingAnswers': json['ratingAnswers'] ?? undefined,
		'access': json['access'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceStudioPublishRequestToJSON(value?: CreateWorldExperiencePlaceStudioPublishRequest | null): any {
	if (value == null) return value;
	return {
		'notes': value.notes,
		'details': CreateWorldExperiencePlaceStudioPublishRequestDetailsToJSON(value.details),
		'ratingAnswers': value.ratingAnswers,
		'access': value.access,
	};
}
