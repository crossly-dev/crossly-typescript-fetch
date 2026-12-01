export interface CreateWorldExperiencePlaceRequest {
	name?: string;
	maxPlayers?: number;
	fillTargetPct?: number;
	socialSlots?: number;
	emptyShutdownS?: number;
}
export function CreateWorldExperiencePlaceRequestFromJSON(json: any): CreateWorldExperiencePlaceRequest {
	return CreateWorldExperiencePlaceRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'maxPlayers': json['maxPlayers'] ?? undefined,
		'fillTargetPct': json['fillTargetPct'] ?? undefined,
		'socialSlots': json['socialSlots'] ?? undefined,
		'emptyShutdownS': json['emptyShutdownS'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceRequestToJSON(value?: CreateWorldExperiencePlaceRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'maxPlayers': value.maxPlayers,
		'fillTargetPct': value.fillTargetPct,
		'socialSlots': value.socialSlots,
		'emptyShutdownS': value.emptyShutdownS,
	};
}
