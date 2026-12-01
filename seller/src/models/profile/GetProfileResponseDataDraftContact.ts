import { GetProfileResponseDataDraftContactEmail, GetProfileResponseDataDraftContactEmailFromJSON, GetProfileResponseDataDraftContactEmailToJSON } from './GetProfileResponseDataDraftContactEmail.ts';
export interface GetProfileResponseDataDraftContact {
	messageButton: boolean;
	email: GetProfileResponseDataDraftContactEmail;
}
export function GetProfileResponseDataDraftContactFromJSON(json: any): GetProfileResponseDataDraftContact {
	return GetProfileResponseDataDraftContactFromJSONTyped(json, false);
}
export function GetProfileResponseDataDraftContactFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftContact {
	if (json == null) return json;
	return {
		'messageButton': json['messageButton'],
		'email': GetProfileResponseDataDraftContactEmailFromJSON(json['email']),
	};
}
export function GetProfileResponseDataDraftContactToJSON(value?: GetProfileResponseDataDraftContact | null): any {
	if (value == null) return value;
	return {
		'messageButton': value.messageButton,
		'email': GetProfileResponseDataDraftContactEmailToJSON(value.email),
	};
}
