export interface CreateProductionDesignConsentRequest {
	optOut: boolean;
}
export function CreateProductionDesignConsentRequestFromJSON(json: any): CreateProductionDesignConsentRequest {
	return CreateProductionDesignConsentRequestFromJSONTyped(json, false);
}
export function CreateProductionDesignConsentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductionDesignConsentRequest {
	if (json == null) return json;
	return {
		'optOut': json['optOut'],
	};
}
export function CreateProductionDesignConsentRequestToJSON(value?: CreateProductionDesignConsentRequest | null): any {
	if (value == null) return value;
	return {
		'optOut': value.optOut,
	};
}
