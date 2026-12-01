import { KindUrl, KindUrlFromJSON, KindUrlToJSON } from '../common/KindUrl.ts';
import { ListWorldExperiencePlacesItem, ListWorldExperiencePlacesItemFromJSON, ListWorldExperiencePlacesItemToJSON } from './ListWorldExperiencePlacesItem.ts';
import { TextChatFilter, TextChatFilterFromJSON, TextChatFilterToJSON } from '../common/TextChatFilter.ts';
/** 3D worlds: the experience (Details reads it); Classic: null. */
export interface GetWorldGameMineResponseDataExperience {
	id: string;
	slug: string;
	name: string;
	description: string;
	genre: string;
	rating: string;
	/** Content descriptors + interactive elements from the rating questionnaire (0860). */
	ratingDescriptors: Array<string>;
	visibility: string;
	status: string;
	iconUrl?: string | null;
	tags: Array<string>;
	devices: Array<string>;
	/** 1170: Details (shared/carnival). */
	languages: Array<string>;
	socialLinks: Array<KindUrl>;
	chatSettings: TextChatFilter;
	template?: string | null;
	/** A person has approved a publish of it (needed before it may be opened to the public). */
	reviewed: boolean;
	createdAt: string;
	updatedAt: string;
	places: Array<ListWorldExperiencePlacesItem>;
}
export function GetWorldGameMineResponseDataExperienceFromJSON(json: any): GetWorldGameMineResponseDataExperience {
	return GetWorldGameMineResponseDataExperienceFromJSONTyped(json, false);
}
export function GetWorldGameMineResponseDataExperienceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataExperience {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'],
		'name': json['name'],
		'description': json['description'],
		'genre': json['genre'],
		'rating': json['rating'],
		'ratingDescriptors': json['ratingDescriptors'],
		'visibility': json['visibility'],
		'status': json['status'],
		'iconUrl': json['iconUrl'] ?? undefined,
		'tags': json['tags'],
		'devices': json['devices'],
		'languages': json['languages'],
		'socialLinks': ((json['socialLinks'] as Array<any>).map(KindUrlFromJSON)),
		'chatSettings': TextChatFilterFromJSON(json['chatSettings']),
		'template': json['template'] ?? undefined,
		'reviewed': json['reviewed'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'places': ((json['places'] as Array<any>).map(ListWorldExperiencePlacesItemFromJSON)),
	};
}
export function GetWorldGameMineResponseDataExperienceToJSON(value?: GetWorldGameMineResponseDataExperience | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'name': value.name,
		'description': value.description,
		'genre': value.genre,
		'rating': value.rating,
		'ratingDescriptors': value.ratingDescriptors,
		'visibility': value.visibility,
		'status': value.status,
		'iconUrl': value.iconUrl,
		'tags': value.tags,
		'devices': value.devices,
		'languages': value.languages,
		'socialLinks': ((value.socialLinks as Array<any>).map(KindUrlToJSON)),
		'chatSettings': TextChatFilterToJSON(value.chatSettings),
		'template': value.template,
		'reviewed': value.reviewed,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'places': ((value.places as Array<any>).map(ListWorldExperiencePlacesItemToJSON)),
	};
}
