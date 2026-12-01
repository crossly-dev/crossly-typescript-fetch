export interface CreateWorldDecorRetractRequestSpace {
	kind: CreateWorldDecorRetractRequestSpaceKindEnum;
	id: string;
}
export enum CreateWorldDecorRetractRequestSpaceKindEnum {
	Home = 'home',
	Shop = 'shop',
	Street = 'street',
	Stall = 'stall'
}
export function CreateWorldDecorRetractRequestSpaceFromJSON(json: any): CreateWorldDecorRetractRequestSpace {
	return CreateWorldDecorRetractRequestSpaceFromJSONTyped(json, false);
}
export function CreateWorldDecorRetractRequestSpaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorRetractRequestSpace {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'id': json['id'],
	};
}
export function CreateWorldDecorRetractRequestSpaceToJSON(value?: CreateWorldDecorRetractRequestSpace | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'id': value.id,
	};
}
