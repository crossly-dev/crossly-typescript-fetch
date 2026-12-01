export interface CreateWorldHallLoanResponseData {
	id: string;
	exhibition: string;
	endsAt: string;
}
export function CreateWorldHallLoanResponseDataFromJSON(json: any): CreateWorldHallLoanResponseData {
	return CreateWorldHallLoanResponseDataFromJSONTyped(json, false);
}
export function CreateWorldHallLoanResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHallLoanResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'exhibition': json['exhibition'],
		'endsAt': json['endsAt'],
	};
}
export function CreateWorldHallLoanResponseDataToJSON(value?: CreateWorldHallLoanResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'exhibition': value.exhibition,
		'endsAt': value.endsAt,
	};
}
