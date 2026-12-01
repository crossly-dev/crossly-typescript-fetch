import { exists, mapValues } from '../../runtime.ts';
import {
  GetProfileResponseDataDraftPrivacy,
  GetProfileResponseDataDraftPrivacyFromJSON,
  GetProfileResponseDataDraftPrivacyFromJSONTyped,
  GetProfileResponseDataDraftPrivacyToJSON,
} from '../profile/GetProfileResponseDataDraftPrivacy.ts';
import {
  GetProfileResponseDataDraftShare,
  GetProfileResponseDataDraftShareFromJSON,
  GetProfileResponseDataDraftShareFromJSONTyped,
  GetProfileResponseDataDraftShareToJSON,
} from '../profile/GetProfileResponseDataDraftShare.ts';
import {
  GetProfileResponseDataDraftSources,
  GetProfileResponseDataDraftSourcesFromJSON,
  GetProfileResponseDataDraftSourcesFromJSONTyped,
  GetProfileResponseDataDraftSourcesToJSON,
} from '../profile/GetProfileResponseDataDraftSources.ts';
import {
  GetSellerProfileResponseDataResolvedDocumentContact,
  GetSellerProfileResponseDataResolvedDocumentContactFromJSON,
  GetSellerProfileResponseDataResolvedDocumentContactFromJSONTyped,
  GetSellerProfileResponseDataResolvedDocumentContactToJSON,
} from './GetSellerProfileResponseDataResolvedDocumentContact.ts';
import {
  GetSellerProfileResponseDataResolvedDocumentHero,
  GetSellerProfileResponseDataResolvedDocumentHeroFromJSON,
  GetSellerProfileResponseDataResolvedDocumentHeroFromJSONTyped,
  GetSellerProfileResponseDataResolvedDocumentHeroToJSON,
} from './GetSellerProfileResponseDataResolvedDocumentHero.ts';
import {
  GetSellerProfileResponseDataResolvedDocumentTheme,
  GetSellerProfileResponseDataResolvedDocumentThemeFromJSON,
  GetSellerProfileResponseDataResolvedDocumentThemeFromJSONTyped,
  GetSellerProfileResponseDataResolvedDocumentThemeToJSON,
} from './GetSellerProfileResponseDataResolvedDocumentTheme.ts';
import {
  TitleDescription2,
  TitleDescription2FromJSON,
  TitleDescription2FromJSONTyped,
  TitleDescription2ToJSON,
} from '../common/TitleDescription2.ts';

export interface GetSellerProfileResponseDataResolvedDocument {
  version: number;
  theme: GetSellerProfileResponseDataResolvedDocumentTheme;
  hero: GetSellerProfileResponseDataResolvedDocumentHero;
  /**
   * Ordered, ≤ 40 (sections.ts limits per kind).
   */
  sections: Array<any>;
  /**
   * ≤ 20, ordered.
   */
  socials: Array<{ [key: string]: any; }>;
  contact: GetSellerProfileResponseDataResolvedDocumentContact;
  sources: GetProfileResponseDataDraftSources;
  share: GetProfileResponseDataDraftShare;
  seo: TitleDescription2;
  privacy: GetProfileResponseDataDraftPrivacy;
}

export function GetSellerProfileResponseDataResolvedDocumentFromJSON(json: any): GetSellerProfileResponseDataResolvedDocument {
  return GetSellerProfileResponseDataResolvedDocumentFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedDocumentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedDocument {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'theme': GetSellerProfileResponseDataResolvedDocumentThemeFromJSON(json['theme']),
    'hero': GetSellerProfileResponseDataResolvedDocumentHeroFromJSON(json['hero']),
    'sections': json['sections'],
    'socials': json['socials'],
    'contact': GetSellerProfileResponseDataResolvedDocumentContactFromJSON(json['contact']),
    'sources': GetProfileResponseDataDraftSourcesFromJSON(json['sources']),
    'share': GetProfileResponseDataDraftShareFromJSON(json['share']),
    'seo': TitleDescription2FromJSON(json['seo']),
    'privacy': GetProfileResponseDataDraftPrivacyFromJSON(json['privacy']),
  };
}

export function GetSellerProfileResponseDataResolvedDocumentToJSON(value?: GetSellerProfileResponseDataResolvedDocument | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'theme': GetSellerProfileResponseDataResolvedDocumentThemeToJSON(value.theme),
    'hero': GetSellerProfileResponseDataResolvedDocumentHeroToJSON(value.hero),
    'sections': value.sections,
    'socials': value.socials,
    'contact': GetSellerProfileResponseDataResolvedDocumentContactToJSON(value.contact),
    'sources': GetProfileResponseDataDraftSourcesToJSON(value.sources),
    'share': GetProfileResponseDataDraftShareToJSON(value.share),
    'seo': TitleDescription2ToJSON(value.seo),
    'privacy': GetProfileResponseDataDraftPrivacyToJSON(value.privacy),
  };
}

