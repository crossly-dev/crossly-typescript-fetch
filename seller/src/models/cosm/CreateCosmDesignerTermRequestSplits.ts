export interface CreateCosmDesignerTermRequestSplits {
	recipientSubjectId: string;
	shareBps: number;
	memo?: string | null;
}
export function CreateCosmDesignerTermRequestSplitsFromJSON(json: any): CreateCosmDesignerTermRequestSplits {
	return CreateCosmDesignerTermRequestSplitsFromJSONTyped(json, false);
}
export function CreateCosmDesignerTermRequestSplitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmDesignerTermRequestSplits {
	if (json == null) return json;
	return {
		'recipientSubjectId': json['recipientSubjectId'],
		'shareBps': json['shareBps'],
		'memo': json['memo'] ?? undefined,
	};
}
export function CreateCosmDesignerTermRequestSplitsToJSON(value?: CreateCosmDesignerTermRequestSplits | null): any {
	if (value == null) return value;
	return {
		'recipientSubjectId': value.recipientSubjectId,
		'shareBps': value.shareBps,
		'memo': value.memo,
	};
}
