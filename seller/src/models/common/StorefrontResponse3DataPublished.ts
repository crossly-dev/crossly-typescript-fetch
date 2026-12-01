import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse3DataDraftAnnouncement,
  StorefrontResponse3DataDraftAnnouncementFromJSON,
  StorefrontResponse3DataDraftAnnouncementFromJSONTyped,
  StorefrontResponse3DataDraftAnnouncementToJSON,
} from './StorefrontResponse3DataDraftAnnouncement.ts';
import {
  StorefrontResponse3DataDraftFooter,
  StorefrontResponse3DataDraftFooterFromJSON,
  StorefrontResponse3DataDraftFooterFromJSONTyped,
  StorefrontResponse3DataDraftFooterToJSON,
} from './StorefrontResponse3DataDraftFooter.ts';
import {
  StorefrontResponse3DataDraftHeader,
  StorefrontResponse3DataDraftHeaderFromJSON,
  StorefrontResponse3DataDraftHeaderFromJSONTyped,
  StorefrontResponse3DataDraftHeaderToJSON,
} from './StorefrontResponse3DataDraftHeader.ts';
import {
  StorefrontResponse3DataDraftPages,
  StorefrontResponse3DataDraftPagesFromJSON,
  StorefrontResponse3DataDraftPagesFromJSONTyped,
  StorefrontResponse3DataDraftPagesToJSON,
} from './StorefrontResponse3DataDraftPages.ts';
import {
  StorefrontResponse3DataDraftPopup,
  StorefrontResponse3DataDraftPopupFromJSON,
  StorefrontResponse3DataDraftPopupFromJSONTyped,
  StorefrontResponse3DataDraftPopupToJSON,
} from './StorefrontResponse3DataDraftPopup.ts';
import {
  StorefrontResponse3DataDraftSeo,
  StorefrontResponse3DataDraftSeoFromJSON,
  StorefrontResponse3DataDraftSeoFromJSONTyped,
  StorefrontResponse3DataDraftSeoToJSON,
} from './StorefrontResponse3DataDraftSeo.ts';
import {
  StorefrontResponse3DataDraftTemplates,
  StorefrontResponse3DataDraftTemplatesFromJSON,
  StorefrontResponse3DataDraftTemplatesFromJSONTyped,
  StorefrontResponse3DataDraftTemplatesToJSON,
} from './StorefrontResponse3DataDraftTemplates.ts';
import {
  StorefrontResponse3DataDraftTheme,
  StorefrontResponse3DataDraftThemeFromJSON,
  StorefrontResponse3DataDraftThemeFromJSONTyped,
  StorefrontResponse3DataDraftThemeToJSON,
} from './StorefrontResponse3DataDraftTheme.ts';
import {
  StorefrontResponse3DataDraftTracking,
  StorefrontResponse3DataDraftTrackingFromJSON,
  StorefrontResponse3DataDraftTrackingFromJSONTyped,
  StorefrontResponse3DataDraftTrackingToJSON,
} from './StorefrontResponse3DataDraftTracking.ts';

export interface StorefrontResponse3DataPublished {
  version: number;
  theme: StorefrontResponse3DataDraftTheme;
  header: StorefrontResponse3DataDraftHeader;
  announcement: StorefrontResponse3DataDraftAnnouncement;
  footer: StorefrontResponse3DataDraftFooter;
  popup: StorefrontResponse3DataDraftPopup;
  seo: StorefrontResponse3DataDraftSeo;
  tracking: StorefrontResponse3DataDraftTracking;
  pages: Array<StorefrontResponse3DataDraftPages>;
  templates: StorefrontResponse3DataDraftTemplates;
}

export function StorefrontResponse3DataPublishedFromJSON(json: any): StorefrontResponse3DataPublished {
  return StorefrontResponse3DataPublishedFromJSONTyped(json, false);
}

export function StorefrontResponse3DataPublishedFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataPublished {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'theme': StorefrontResponse3DataDraftThemeFromJSON(json['theme']),
    'header': StorefrontResponse3DataDraftHeaderFromJSON(json['header']),
    'announcement': StorefrontResponse3DataDraftAnnouncementFromJSON(json['announcement']),
    'footer': StorefrontResponse3DataDraftFooterFromJSON(json['footer']),
    'popup': StorefrontResponse3DataDraftPopupFromJSON(json['popup']),
    'seo': StorefrontResponse3DataDraftSeoFromJSON(json['seo']),
    'tracking': StorefrontResponse3DataDraftTrackingFromJSON(json['tracking']),
    'pages': ((json['pages'] as Array<any>).map(StorefrontResponse3DataDraftPagesFromJSON)),
    'templates': StorefrontResponse3DataDraftTemplatesFromJSON(json['templates']),
  };
}

export function StorefrontResponse3DataPublishedToJSON(value?: StorefrontResponse3DataPublished | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'theme': StorefrontResponse3DataDraftThemeToJSON(value.theme),
    'header': StorefrontResponse3DataDraftHeaderToJSON(value.header),
    'announcement': StorefrontResponse3DataDraftAnnouncementToJSON(value.announcement),
    'footer': StorefrontResponse3DataDraftFooterToJSON(value.footer),
    'popup': StorefrontResponse3DataDraftPopupToJSON(value.popup),
    'seo': StorefrontResponse3DataDraftSeoToJSON(value.seo),
    'tracking': StorefrontResponse3DataDraftTrackingToJSON(value.tracking),
    'pages': ((value.pages as Array<any>).map(StorefrontResponse3DataDraftPagesToJSON)),
    'templates': StorefrontResponse3DataDraftTemplatesToJSON(value.templates),
  };
}

