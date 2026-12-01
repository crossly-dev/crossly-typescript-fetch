export interface CreateBuyerCartOptimizerRequest {
	text: string;
	fewestPackages?: boolean;
}
export function CreateBuyerCartOptimizerRequestFromJSON(json: any): CreateBuyerCartOptimizerRequest {
	return CreateBuyerCartOptimizerRequestFromJSONTyped(json, false);
}
export function CreateBuyerCartOptimizerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerRequest {
	if (json == null) return json;
	return {
		'text': json['text'],
		'fewestPackages': json['fewestPackages'] ?? undefined,
	};
}
export function CreateBuyerCartOptimizerRequestToJSON(value?: CreateBuyerCartOptimizerRequest | null): any {
	if (value == null) return value;
	return {
		'text': value.text,
		'fewestPackages': value.fewestPackages,
	};
}
