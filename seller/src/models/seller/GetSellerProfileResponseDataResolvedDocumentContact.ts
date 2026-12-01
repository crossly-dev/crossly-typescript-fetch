export interface GetSellerProfileResponseDataResolvedDocumentContact {
	messageButton: boolean;
	email: { [key: string]: any; };
}
export function GetSellerProfileResponseDataResolvedDocumentContactFromJSON(json: any): GetSellerProfileResponseDataResolvedDocumentContact {
	return GetSellerProfileResponseDataResolvedDocumentContactFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataResolvedDocumentContactFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedDocumentContact {
	if (json == null) return json;
	return {
		'messageButton': json['messageButton'],
		'email': json['email'],
	};
}
export function GetSellerProfileResponseDataResolvedDocumentContactToJSON(value?: GetSellerProfileResponseDataResolvedDocumentContact | null): any {
	if (value == null) return value;
	return {
		'messageButton': value.messageButton,
		'email': value.email,
	};
}
