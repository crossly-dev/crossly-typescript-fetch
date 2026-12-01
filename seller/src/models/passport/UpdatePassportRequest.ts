import { exists } from '../../runtime.ts';
import { PassportResponseDataDetails, PassportResponseDataDetailsFromJSON, PassportResponseDataDetailsToJSON } from '../common/PassportResponseDataDetails.ts';
export interface UpdatePassportRequest {
	details?: PassportResponseDataDetails;
	photos?: Array<string>;
}
export function UpdatePassportRequestFromJSON(json: any): UpdatePassportRequest {
	return UpdatePassportRequestFromJSONTyped(json, false);
}
export function UpdatePassportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePassportRequest {
	if (json == null) return json;
	return {
		'details': !exists(json, 'details') ? undefined : PassportResponseDataDetailsFromJSON(json['details']),
		'photos': json['photos'] ?? undefined,
	};
}
export function UpdatePassportRequestToJSON(value?: UpdatePassportRequest | null): any {
	if (value == null) return value;
	return {
		'details': PassportResponseDataDetailsToJSON(value.details),
		'photos': value.photos,
	};
}
