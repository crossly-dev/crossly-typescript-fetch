export interface CreateWorldExperienceRewardDefinitionRequest {
	key: string;
	kind: CreateWorldExperienceRewardDefinitionRequestKindEnum;
	name: string;
	description?: string;
	imageUrl?: string | null;
	cosmeticId?: string;
	amount?: number;
	perPlayerDaily?: number;
	active?: boolean;
}
export enum CreateWorldExperienceRewardDefinitionRequestKindEnum {
	Item = 'item',
	Cosm = 'cosm',
	Decor = 'decor',
	Cbx = 'cbx',
	Pin = 'pin',
	Emote = 'emote'
}
export function CreateWorldExperienceRewardDefinitionRequestFromJSON(json: any): CreateWorldExperienceRewardDefinitionRequest {
	return CreateWorldExperienceRewardDefinitionRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceRewardDefinitionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDefinitionRequest {
	if (json == null) return json;
	return {
		'key': json['key'],
		'kind': json['kind'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'cosmeticId': json['cosmeticId'] ?? undefined,
		'amount': json['amount'] ?? undefined,
		'perPlayerDaily': json['perPlayerDaily'] ?? undefined,
		'active': json['active'] ?? undefined,
	};
}
export function CreateWorldExperienceRewardDefinitionRequestToJSON(value?: CreateWorldExperienceRewardDefinitionRequest | null): any {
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
