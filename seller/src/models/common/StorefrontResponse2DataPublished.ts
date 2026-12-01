import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontResponse2DataDraftTemplates,
  StorefrontResponse2DataDraftTemplatesFromJSON,
  StorefrontResponse2DataDraftTemplatesFromJSONTyped,
  StorefrontResponse2DataDraftTemplatesToJSON,
} from './StorefrontResponse2DataDraftTemplates.ts';
import {
  StorefrontResponse2DataDraftTheme,
  StorefrontResponse2DataDraftThemeFromJSON,
  StorefrontResponse2DataDraftThemeFromJSONTyped,
  StorefrontResponse2DataDraftThemeToJSON,
} from './StorefrontResponse2DataDraftTheme.ts';
import {
  StorefrontResponse2DataDraftTracking,
  StorefrontResponse2DataDraftTrackingFromJSON,
  StorefrontResponse2DataDraftTrackingFromJSONTyped,
  StorefrontResponse2DataDraftTrackingToJSON,
} from './StorefrontResponse2DataDraftTracking.ts';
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

export interface StorefrontResponse2DataPublished {
  version: number;
  theme: StorefrontResponse2DataDraftTheme;
  header: StorefrontResponse3DataDraftHeader;
  announcement: StorefrontResponse3DataDraftAnnouncement;
  footer: StorefrontResponse3DataDraftFooter;
  popup: StorefrontResponse3DataDraftPopup;
  seo: StorefrontResponse3DataDraftSeo;
  tracking: StorefrontResponse2DataDraftTracking;
  pages: Array<{ [key: string]: any; }>;
  templates: StorefrontResponse2DataDraftTemplates;
}

export function StorefrontResponse2DataPublishedFromJSON(json: any): StorefrontResponse2DataPublished {
  return StorefrontResponse2DataPublishedFromJSONTyped(json, false);
}

export function StorefrontResponse2DataPublishedFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse2DataPublished {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'theme': StorefrontResponse2DataDraftThemeFromJSON(json['theme']),
    'header': StorefrontResponse3DataDraftHeaderFromJSON(json['header']),
    'announcement': StorefrontResponse3DataDraftAnnouncementFromJSON(json['announcement']),
    'footer': StorefrontResponse3DataDraftFooterFromJSON(json['footer']),
    'popup': StorefrontResponse3DataDraftPopupFromJSON(json['popup']),
    'seo': StorefrontResponse3DataDraftSeoFromJSON(json['seo']),
    'tracking': StorefrontResponse2DataDraftTrackingFromJSON(json['tracking']),
    'pages': json['pages'],
    'templates': StorefrontResponse2DataDraftTemplatesFromJSON(json['templates']),
  };
}

export function StorefrontResponse2DataPublishedToJSON(value?: StorefrontResponse2DataPublished | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'theme': StorefrontResponse2DataDraftThemeToJSON(value.theme),
    'header': StorefrontResponse3DataDraftHeaderToJSON(value.header),
    'announcement': StorefrontResponse3DataDraftAnnouncementToJSON(value.announcement),
    'footer': StorefrontResponse3DataDraftFooterToJSON(value.footer),
    'popup': StorefrontResponse3DataDraftPopupToJSON(value.popup),
    'seo': StorefrontResponse3DataDraftSeoToJSON(value.seo),
    'tracking': StorefrontResponse2DataDraftTrackingToJSON(value.tracking),
    'pages': value.pages,
    'templates': StorefrontResponse2DataDraftTemplatesToJSON(value.templates),
  };
}

