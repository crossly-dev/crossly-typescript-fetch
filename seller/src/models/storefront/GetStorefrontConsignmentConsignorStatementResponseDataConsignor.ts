export interface GetStorefrontConsignmentConsignorStatementResponseDataConsignor {
	id: string;
	name: string;
	email?: string | null;
}
export function GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSON(json: any): GetStorefrontConsignmentConsignorStatementResponseDataConsignor {
	return GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSONTyped(json, false);
}
export function GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorStatementResponseDataConsignor {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'email': json['email'] ?? undefined,
	};
}
export function GetStorefrontConsignmentConsignorStatementResponseDataConsignorToJSON(value?: GetStorefrontConsignmentConsignorStatementResponseDataConsignor | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'email': value.email,
	};
}
