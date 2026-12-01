import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftFooter {
  layout: StorefrontResponse3DataDraftFooterLayoutEnum;
  columns: Array<{ [key: string]: any; }>;
  showNewsletter: boolean;
  newsletterTitle: string;
  newsletterBody: string;
  showSocial: boolean;
  showPaymentIcons: boolean;
  showPolicies: boolean;
  /**
   * "Powered by Crossly".
   */
  showPoweredBy: boolean;
  copyright: string;
}

export enum StorefrontResponse3DataDraftFooterLayoutEnum {
  Columns = 'columns',
  Centered = 'centered',
  Minimal = 'minimal'
}

export function StorefrontResponse3DataDraftFooterFromJSON(json: any): StorefrontResponse3DataDraftFooter {
  return StorefrontResponse3DataDraftFooterFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftFooterFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftFooter {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'layout': json['layout'],
    'columns': json['columns'],
    'showNewsletter': json['showNewsletter'],
    'newsletterTitle': json['newsletterTitle'],
    'newsletterBody': json['newsletterBody'],
    'showSocial': json['showSocial'],
    'showPaymentIcons': json['showPaymentIcons'],
    'showPolicies': json['showPolicies'],
    'showPoweredBy': json['showPoweredBy'],
    'copyright': json['copyright'],
  };
}

export function StorefrontResponse3DataDraftFooterToJSON(value?: StorefrontResponse3DataDraftFooter | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'layout': value.layout,
    'columns': value.columns,
    'showNewsletter': value.showNewsletter,
    'newsletterTitle': value.newsletterTitle,
    'newsletterBody': value.newsletterBody,
    'showSocial': value.showSocial,
    'showPaymentIcons': value.showPaymentIcons,
    'showPolicies': value.showPolicies,
    'showPoweredBy': value.showPoweredBy,
    'copyright': value.copyright,
  };
}

