export interface DeleteBuyerDropJoinResponse {
	left: boolean;
}
export function DeleteBuyerDropJoinResponseFromJSON(json: any): DeleteBuyerDropJoinResponse {
	return DeleteBuyerDropJoinResponseFromJSONTyped(json, false);
}
export function DeleteBuyerDropJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerDropJoinResponse {
	if (json == null) return json;
	return {
		'left': json['left'],
	};
}
export function DeleteBuyerDropJoinResponseToJSON(value?: DeleteBuyerDropJoinResponse | null): any {
	if (value == null) return value;
	return {
		'left': value.left,
	};
}
