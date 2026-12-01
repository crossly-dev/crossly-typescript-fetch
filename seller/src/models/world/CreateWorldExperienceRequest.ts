import { exists } from '../../runtime.ts';
import { KindUrl, KindUrlFromJSON, KindUrlToJSON } from '../common/KindUrl.ts';
export interface CreateWorldExperienceRequest {
	name: string;
	description?: string;
	genre?: string;
	rating?: CreateWorldExperienceRequestRatingEnum;
	iconUrl?: string | null;
	/** Carnival Studio › Details (services/worlds/write.ts cleanLists validates the values). */
	tags?: Array<string>;
	devices?: Array<string>;
	languages?: Array<string>;
	socialLinks?: Array<KindUrl>;
	template?: string | null;
}
export enum CreateWorldExperienceRequestRatingEnum {
	Everyone = 'everyone',
	Teen = 'teen',
	Mature = 'mature'
}
export function CreateWorldExperienceRequestFromJSON(json: any): CreateWorldExperienceRequest {
	return CreateWorldExperienceRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'genre': json['genre'] ?? undefined,
		'rating': json['rating'] ?? undefined,
		'iconUrl': json['iconUrl'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'devices': json['devices'] ?? undefined,
		'languages': json['languages'] ?? undefined,
		'socialLinks': !exists(json, 'socialLinks') ? undefined : ((json['socialLinks'] as Array<any>).map(KindUrlFromJSON)),
		'template': json['template'] ?? undefined,
	};
}
export function CreateWorldExperienceRequestToJSON(value?: CreateWorldExperienceRequest | null): any {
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
		'template': value.template,
	};
}
