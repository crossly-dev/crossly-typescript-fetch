import { GetProfileResponseDataDraftContact, GetProfileResponseDataDraftContactFromJSON, GetProfileResponseDataDraftContactToJSON } from './GetProfileResponseDataDraftContact.ts';
import { GetProfileResponseDataDraftHero, GetProfileResponseDataDraftHeroFromJSON, GetProfileResponseDataDraftHeroToJSON } from './GetProfileResponseDataDraftHero.ts';
import { GetProfileResponseDataDraftPrivacy, GetProfileResponseDataDraftPrivacyFromJSON, GetProfileResponseDataDraftPrivacyToJSON } from './GetProfileResponseDataDraftPrivacy.ts';
import { GetProfileResponseDataDraftShare, GetProfileResponseDataDraftShareFromJSON, GetProfileResponseDataDraftShareToJSON } from './GetProfileResponseDataDraftShare.ts';
import { GetProfileResponseDataDraftSocials, GetProfileResponseDataDraftSocialsFromJSON, GetProfileResponseDataDraftSocialsToJSON } from './GetProfileResponseDataDraftSocials.ts';
import { GetProfileResponseDataDraftSources, GetProfileResponseDataDraftSourcesFromJSON, GetProfileResponseDataDraftSourcesToJSON } from './GetProfileResponseDataDraftSources.ts';
import { GetProfileResponseDataDraftTheme, GetProfileResponseDataDraftThemeFromJSON, GetProfileResponseDataDraftThemeToJSON } from './GetProfileResponseDataDraftTheme.ts';
import { TitleDescription2, TitleDescription2FromJSON, TitleDescription2ToJSON } from '../common/TitleDescription2.ts';
export interface CreateProfilePublishResponseDataDocument {
	version: number;
	theme: GetProfileResponseDataDraftTheme;
	hero: GetProfileResponseDataDraftHero;
	/** Ordered, ≤ 40 (sections.ts limits per kind). */
	sections: Array<any>;
	/** ≤ 20, ordered. */
	socials: Array<GetProfileResponseDataDraftSocials>;
	contact: GetProfileResponseDataDraftContact;
	sources: GetProfileResponseDataDraftSources;
	share: GetProfileResponseDataDraftShare;
	seo: TitleDescription2;
	privacy: GetProfileResponseDataDraftPrivacy;
}
export function CreateProfilePublishResponseDataDocumentFromJSON(json: any): CreateProfilePublishResponseDataDocument {
	return CreateProfilePublishResponseDataDocumentFromJSONTyped(json, false);
}
export function CreateProfilePublishResponseDataDocumentFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfilePublishResponseDataDocument {
	if (json == null) return json;
	return {
		'version': json['version'],
		'theme': GetProfileResponseDataDraftThemeFromJSON(json['theme']),
		'hero': GetProfileResponseDataDraftHeroFromJSON(json['hero']),
		'sections': json['sections'],
		'socials': ((json['socials'] as Array<any>).map(GetProfileResponseDataDraftSocialsFromJSON)),
		'contact': GetProfileResponseDataDraftContactFromJSON(json['contact']),
		'sources': GetProfileResponseDataDraftSourcesFromJSON(json['sources']),
		'share': GetProfileResponseDataDraftShareFromJSON(json['share']),
		'seo': TitleDescription2FromJSON(json['seo']),
		'privacy': GetProfileResponseDataDraftPrivacyFromJSON(json['privacy']),
	};
}
export function CreateProfilePublishResponseDataDocumentToJSON(value?: CreateProfilePublishResponseDataDocument | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'theme': GetProfileResponseDataDraftThemeToJSON(value.theme),
		'hero': GetProfileResponseDataDraftHeroToJSON(value.hero),
		'sections': value.sections,
		'socials': ((value.socials as Array<any>).map(GetProfileResponseDataDraftSocialsToJSON)),
		'contact': GetProfileResponseDataDraftContactToJSON(value.contact),
		'sources': GetProfileResponseDataDraftSourcesToJSON(value.sources),
		'share': GetProfileResponseDataDraftShareToJSON(value.share),
		'seo': TitleDescription2ToJSON(value.seo),
		'privacy': GetProfileResponseDataDraftPrivacyToJSON(value.privacy),
	};
}
