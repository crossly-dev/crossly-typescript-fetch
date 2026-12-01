export interface CreateTcgCreatorGameStarterRequest {
	key: string;
}
export function CreateTcgCreatorGameStarterRequestFromJSON(json: any): CreateTcgCreatorGameStarterRequest {
	return CreateTcgCreatorGameStarterRequestFromJSONTyped(json, false);
}
export function CreateTcgCreatorGameStarterRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameStarterRequest {
	if (json == null) return json;
	return {
		'key': json['key'],
	};
}
export function CreateTcgCreatorGameStarterRequestToJSON(value?: CreateTcgCreatorGameStarterRequest | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
	};
}
