export interface GetMagicDraftResponseDraft {
	id: string;
	createdAt: Date;
	userId: string;
	listingId?: string | null;
	runId: string;
	selectedMatchKeys?: Array<string> | null;
	chosenPriceCents?: number | null;
	chosenQuantity?: number | null;
	chosenCondition?: string | null;
}
export function GetMagicDraftResponseDraftFromJSON(json: any): GetMagicDraftResponseDraft {
	return GetMagicDraftResponseDraftFromJSONTyped(json, false);
}
export function GetMagicDraftResponseDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMagicDraftResponseDraft {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'listingId': json['listingId'] ?? undefined,
		'runId': json['runId'],
		'selectedMatchKeys': json['selectedMatchKeys'] ?? undefined,
		'chosenPriceCents': json['chosenPriceCents'] ?? undefined,
		'chosenQuantity': json['chosenQuantity'] ?? undefined,
		'chosenCondition': json['chosenCondition'] ?? undefined,
	};
}
export function GetMagicDraftResponseDraftToJSON(value?: GetMagicDraftResponseDraft | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'listingId': value.listingId,
		'runId': value.runId,
		'selectedMatchKeys': value.selectedMatchKeys,
		'chosenPriceCents': value.chosenPriceCents,
		'chosenQuantity': value.chosenQuantity,
		'chosenCondition': value.chosenCondition,
	};
}
