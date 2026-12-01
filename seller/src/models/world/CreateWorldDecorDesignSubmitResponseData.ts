export interface CreateWorldDecorDesignSubmitResponseData {
	reviewId: string;
	state: string;
	created: boolean;
}
export function CreateWorldDecorDesignSubmitResponseDataFromJSON(json: any): CreateWorldDecorDesignSubmitResponseData {
	return CreateWorldDecorDesignSubmitResponseDataFromJSONTyped(json, false);
}
export function CreateWorldDecorDesignSubmitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorDesignSubmitResponseData {
	if (json == null) return json;
	return {
		'reviewId': json['reviewId'],
		'state': json['state'],
		'created': json['created'],
	};
}
export function CreateWorldDecorDesignSubmitResponseDataToJSON(value?: CreateWorldDecorDesignSubmitResponseData | null): any {
	if (value == null) return value;
	return {
		'reviewId': value.reviewId,
		'state': value.state,
		'created': value.created,
	};
}
