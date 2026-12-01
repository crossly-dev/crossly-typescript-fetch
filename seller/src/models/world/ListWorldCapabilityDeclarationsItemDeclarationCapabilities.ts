export interface ListWorldCapabilityDeclarationsItemDeclarationCapabilities {
	kind: ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesKindEnum;
	params: { [key: string]: any; };
}
export enum ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesKindEnum {
	Portal = 'portal',
	Interactive = 'interactive',
	Place = 'place',
	Display = 'display',
	Badge = 'badge',
	Perk = 'perk',
	Wear = 'wear',
	Emote = 'emote',
	RoomTheme = 'room_theme',
	Pet = 'pet',
	Gate = 'gate',
	Quest = 'quest',
	GamePass = 'game_pass'
}
export function ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSON(json: any): ListWorldCapabilityDeclarationsItemDeclarationCapabilities {
	return ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSONTyped(json, false);
}
export function ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCapabilityDeclarationsItemDeclarationCapabilities {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'params': json['params'],
	};
}
export function ListWorldCapabilityDeclarationsItemDeclarationCapabilitiesToJSON(value?: ListWorldCapabilityDeclarationsItemDeclarationCapabilities | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'params': value.params,
	};
}
