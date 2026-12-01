import { exists } from '../../runtime.ts';
import { KindUrl, KindUrlFromJSON, KindUrlToJSON } from '../common/KindUrl.ts';
export interface UpdateWorldExperienceRequest {
	name?: string;
	description?: string;
	genre?: string;
	rating?: UpdateWorldExperienceRequestRatingEnum;
	iconUrl?: string | null;
	/** Carnival Studio › Details (services/worlds/write.ts cleanLists validates the values). */
	tags?: Array<string>;
	devices?: Array<string>;
	languages?: Array<string>;
	socialLinks?: Array<KindUrl>;
}
export enum UpdateWorldExperienceRequestRatingEnum {
	Everyone = 'everyone',
	Teen = 'teen',
	Mature = 'mature'
}
export function UpdateWorldExperienceRequestFromJSON(json: any): UpdateWorldExperienceRequest {
	return UpdateWorldExperienceRequestFromJSONTyped(json, false);
}
export function UpdateWorldExperienceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'genre': json['genre'] ?? undefined,
		'rating': json['rating'] ?? undefined,
		'iconUrl': json['iconUrl'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'devices': json['devices'] ?? undefined,
		'languages': json['languages'] ?? undefined,
		'socialLinks': !exists(json, 'socialLinks') ? undefined : ((json['socialLinks'] as Array<any>).map(KindUrlFromJSON)),
	};
}
export function UpdateWorldExperienceRequestToJSON(value?: UpdateWorldExperienceRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'genre': value.genre,
		'rating': value.rating,
		'iconUrl': value.iconUrl,
		'tags': value.tags,
		'devices': value.devices,
		'languages': value.languages,
		'socialLinks': value.socialLinks === undefined ? undefined : ((value.socialLinks as Array<any>).map(KindUrlToJSON)),
	};
}
