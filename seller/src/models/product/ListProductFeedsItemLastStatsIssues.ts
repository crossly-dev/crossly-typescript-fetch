import { exists, mapValues } from '../../runtime.ts';
export interface ListProductFeedsItemLastStatsIssues {
  missingImage?: number | null;
  missingTitle?: number | null;
  missingPrice?: number | null;
  missingDescription?: number | null;
  missingBrand?: number | null;
  missingGtin?: number | null;
  missingCategory?: number | null;
  invalidGtin?: number | null;
  missingLink?: number | null;
  invalidLink?: number | null;
  titleTooLong?: number | null;
  descriptionTooLong?: number | null;
}

export function ListProductFeedsItemLastStatsIssuesFromJSON(json: any): ListProductFeedsItemLastStatsIssues {
  return ListProductFeedsItemLastStatsIssuesFromJSONTyped(json, false);
}

export function ListProductFeedsItemLastStatsIssuesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProductFeedsItemLastStatsIssues {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'missingImage': !exists(json, 'missing_image') ? undefined : json['missing_image'],
    'missingTitle': !exists(json, 'missing_title') ? undefined : json['missing_title'],
    'missingPrice': !exists(json, 'missing_price') ? undefined : json['missing_price'],
    'missingDescription': !exists(json, 'missing_description') ? undefined : json['missing_description'],
    'missingBrand': !exists(json, 'missing_brand') ? undefined : json['missing_brand'],
    'missingGtin': !exists(json, 'missing_gtin') ? undefined : json['missing_gtin'],
    'missingCategory': !exists(json, 'missing_category') ? undefined : json['missing_category'],
    'invalidGtin': !exists(json, 'invalid_gtin') ? undefined : json['invalid_gtin'],
    'missingLink': !exists(json, 'missing_link') ? undefined : json['missing_link'],
    'invalidLink': !exists(json, 'invalid_link') ? undefined : json['invalid_link'],
    'titleTooLong': !exists(json, 'title_too_long') ? undefined : json['title_too_long'],
    'descriptionTooLong': !exists(json, 'description_too_long') ? undefined : json['description_too_long'],
  };
}

export function ListProductFeedsItemLastStatsIssuesToJSON(value?: ListProductFeedsItemLastStatsIssues | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'missing_image': value.missingImage,
    'missing_title': value.missingTitle,
    'missing_price': value.missingPrice,
    'missing_description': value.missingDescription,
    'missing_brand': value.missingBrand,
    'missing_gtin': value.missingGtin,
    'missing_category': value.missingCategory,
    'invalid_gtin': value.invalidGtin,
    'missing_link': value.missingLink,
    'invalid_link': value.invalidLink,
    'title_too_long': value.titleTooLong,
    'description_too_long': value.descriptionTooLong,
  };
}

