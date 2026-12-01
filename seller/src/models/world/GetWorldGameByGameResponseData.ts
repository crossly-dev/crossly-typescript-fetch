import { exists } from '../../runtime.ts';
import { GetWorldExperienceShowcaseResponseDataShowcase, GetWorldExperienceShowcaseResponseDataShowcaseFromJSON, GetWorldExperienceShowcaseResponseDataShowcaseToJSON } from './GetWorldExperienceShowcaseResponseDataShowcase.ts';
import { GetWorldGameByGameResponseDataArt, GetWorldGameByGameResponseDataArtFromJSON, GetWorldGameByGameResponseDataArtToJSON } from './GetWorldGameByGameResponseDataArt.ts';
import { GetWorldGameByGameResponseDataCreator, GetWorldGameByGameResponseDataCreatorFromJSON, GetWorldGameByGameResponseDataCreatorToJSON } from './GetWorldGameByGameResponseDataCreator.ts';
import { GetWorldGameByGameResponseDataGallery, GetWorldGameByGameResponseDataGalleryFromJSON, GetWorldGameByGameResponseDataGalleryToJSON } from './GetWorldGameByGameResponseDataGallery.ts';
import { GetWorldGameByGameResponseDataRating, GetWorldGameByGameResponseDataRatingFromJSON, GetWorldGameByGameResponseDataRatingToJSON } from './GetWorldGameByGameResponseDataRating.ts';
import { GetWorldGameByGameResponseDataStore, GetWorldGameByGameResponseDataStoreFromJSON, GetWorldGameByGameResponseDataStoreToJSON } from './GetWorldGameByGameResponseDataStore.ts';
import { GetWorldGameByGameResponseDataUpdates, GetWorldGameByGameResponseDataUpdatesFromJSON, GetWorldGameByGameResponseDataUpdatesToJSON } from './GetWorldGameByGameResponseDataUpdates.ts';
import { ListWorldRecentItem, ListWorldRecentItemFromJSON, ListWorldRecentItemToJSON } from './ListWorldRecentItem.ts';
export interface GetWorldGameByGameResponseData {
	key: string;
	/** The Crossly Carnival game (Worlds engine experience) id (null: a Classic game, card game or table). */
	experienceId?: string | null;
	tile: ListWorldRecentItem;
	description: string;
	tags: Array<string>;
	genreLabel: string;
	creator: GetWorldGameByGameResponseDataCreator;
	/** Gallery images, hosted by Crossly; the first is the tile's thumbnail. */
	media: Array<string>;
	/** Sessions ever played. */
	visits: number;
	createdAt?: string | null;
	updatedAt?: string | null;
	rating: GetWorldGameByGameResponseDataRating;
	/** Places in the experience (Worlds), 1 for anything else. */
	places: number;
	/** The Servers tab: public servers can be listed and joined one by one (Worlds). */
	serverBrowser: boolean;
	store: Array<GetWorldGameByGameResponseDataStore>;
	updates: Array<GetWorldGameByGameResponseDataUpdates>;
	/** Opens it in the Crossly World app (Worlds only). */
	appLink?: string | null;
	/**
	 * Listings the creator showcases on the game's page (1193, Carnival Studio › Details › Showcase): their own live
	 * Crossly listings, in their order; `href` opens the shop page. Optional: Classic games and older clients have none.
	 */
	showcase?: Array<GetWorldExperienceShowcaseResponseDataShowcase> | null;
	/**
	 * The creator's gallery (screenshots and videos uploaded in Carnival Studio, shown once a
	 * person approved them; api services/worlds/gallery), in the creator's order. Approved
	 * screenshots also lead `media`, so a client that only reads `media` still shows them.
	 */
	gallery: Array<GetWorldGameByGameResponseDataGallery>;
	art?: GetWorldGameByGameResponseDataArt | null;
}
export function GetWorldGameByGameResponseDataFromJSON(json: any): GetWorldGameByGameResponseData {
	return GetWorldGameByGameResponseDataFromJSONTyped(json, false);
}
export function GetWorldGameByGameResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameByGameResponseData {
	if (json == null) return json;
	return {
		'key': json['key'],
		'experienceId': json['experienceId'] ?? undefined,
		'tile': ListWorldRecentItemFromJSON(json['tile']),
		'description': json['description'],
		'tags': json['tags'],
		'genreLabel': json['genreLabel'],
		'creator': GetWorldGameByGameResponseDataCreatorFromJSON(json['creator']),
		'media': json['media'],
		'visits': json['visits'],
		'createdAt': json['createdAt'] ?? undefined,
		'updatedAt': json['updatedAt'] ?? undefined,
		'rating': GetWorldGameByGameResponseDataRatingFromJSON(json['rating']),
		'places': json['places'],
		'serverBrowser': json['serverBrowser'],
		'store': ((json['store'] as Array<any>).map(GetWorldGameByGameResponseDataStoreFromJSON)),
		'updates': ((json['updates'] as Array<any>).map(GetWorldGameByGameResponseDataUpdatesFromJSON)),
		'appLink': json['appLink'] ?? undefined,
		'showcase': !exists(json, 'showcase') ? undefined : (json['showcase'] === null ? null : (json['showcase'] as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseFromJSON)),
		'gallery': ((json['gallery'] as Array<any>).map(GetWorldGameByGameResponseDataGalleryFromJSON)),
		'art': !exists(json, 'art') ? undefined : GetWorldGameByGameResponseDataArtFromJSON(json['art']),
	};
}
export function GetWorldGameByGameResponseDataToJSON(value?: GetWorldGameByGameResponseData | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'experienceId': value.experienceId,
		'tile': ListWorldRecentItemToJSON(value.tile),
		'description': value.description,
		'tags': value.tags,
		'genreLabel': value.genreLabel,
		'creator': GetWorldGameByGameResponseDataCreatorToJSON(value.creator),
		'media': value.media,
		'visits': value.visits,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'rating': GetWorldGameByGameResponseDataRatingToJSON(value.rating),
		'places': value.places,
		'serverBrowser': value.serverBrowser,
		'store': ((value.store as Array<any>).map(GetWorldGameByGameResponseDataStoreToJSON)),
		'updates': ((value.updates as Array<any>).map(GetWorldGameByGameResponseDataUpdatesToJSON)),
		'appLink': value.appLink,
		'showcase': value.showcase === undefined ? undefined : (value.showcase === null ? null : (value.showcase as Array<any>).map(GetWorldExperienceShowcaseResponseDataShowcaseToJSON)),
		'gallery': ((value.gallery as Array<any>).map(GetWorldGameByGameResponseDataGalleryToJSON)),
		'art': GetWorldGameByGameResponseDataArtToJSON(value.art),
	};
}
