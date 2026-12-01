export interface UpdateWorldExperienceRewardDefinitionRequest {
	key?: string;
	kind?: UpdateWorldExperienceRewardDefinitionRequestKindEnum;
	name?: string;
	description?: string;
	imageUrl?: string | null;
	cosmeticId?: string;
	amount?: number;
	perPlayerDaily?: number;
	active?: boolean;
}
export enum UpdateWorldExperienceRewardDefinitionRequestKindEnum {
	Item = 'item',
	Cosm = 'cosm',
	Decor = 'decor',
	Cbx = 'cbx',
	Pin = 'pin',
	Emote = 'emote'
}
export function UpdateWorldExperienceRewardDefinitionRequestFromJSON(json: any): UpdateWorldExperienceRewardDefinitionRequest {
	return UpdateWorldExperienceRewardDefinitionRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceRewardDefinitionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceRewardDefinitionRequest {
	if (json == null) return json;
	return {
		'key': json['key'] ?? undefined,
		'kind': json['kind'] ?? undefined,
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'amount': json['amount'] ?? undefined,
		'perPlayerDaily': json['perPlayerDaily'] ?? undefined,
		'active': json['active'] ?? undefined,
	};
}
export function UpdateWorldExperienceRewardDefinitionRequestToJSON(value?: UpdateWorldExperienceRewardDefinitionRequest | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'kind': value.kind,
		'name': value.name,
		'description': value.description,
		'imageUrl': value.imageUrl,
		'cosmeticId': value.cosmeticId,
		'amount': value.amount,
		'perPlayerDaily': value.perPlayerDaily,
		'active': value.active,
	};
}
