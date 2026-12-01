import { exists } from '../../runtime.ts';
import { TitleDescription, TitleDescriptionFromJSON, TitleDescriptionToJSON } from './TitleDescription.ts';
export interface StorefrontSitePostResponseDataDraft {
	title: string;
	excerpt: string;
	coverImageUrl?: string | null;
	tags: Array<string>;
	seo?: TitleDescription | null;
	sections: Array<any>;
}
export function StorefrontSitePostResponseDataDraftFromJSON(json: any): StorefrontSitePostResponseDataDraft {
	return StorefrontSitePostResponseDataDraftFromJSONTyped(json, false);
}
export function StorefrontSitePostResponseDataDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSitePostResponseDataDraft {
	if (json == null) return json;
	return {
		'title': json['title'],
		'excerpt': json['excerpt'],
		'coverImageUrl': json['coverImageUrl'] ?? undefined,
		'tags': json['tags'],
		'seo': !exists(json, 'seo') ? undefined : TitleDescriptionFromJSON(json['seo']),
		'sections': json['sections'],
	};
}
export function StorefrontSitePostResponseDataDraftToJSON(value?: StorefrontSitePostResponseDataDraft | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'excerpt': value.excerpt,
		'coverImageUrl': value.coverImageUrl,
		'tags': value.tags,
		'seo': TitleDescriptionToJSON(value.seo),
		'sections': value.sections,
	};
}
