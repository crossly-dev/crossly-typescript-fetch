import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemReleases {
  platform: string;
  state: ListBrandingDropsItemReleasesStateEnum;
  /**
   * When the marketplace publishes (or published).
   */
  releaseAt: string;
  listings: number;
  published: number;
  publishing: number;
  failed: number;
  delisted: number;
  /**
   * The first publish error the marketplace returned, when one failed.
   */
  error?: string | null;
  /**
   * The seller may retry the failed publishes now.
   */
  retryable: boolean;
}

export enum ListBrandingDropsItemReleasesStateEnum {
  Published = 'published',
  Failed = 'failed',
  Scheduled = 'scheduled',
  Delisted = 'delisted',
  Publishing = 'publishing',
  NotReleased = 'not_released'
}

export function ListBrandingDropsItemReleasesFromJSON(json: any): ListBrandingDropsItemReleases {
  return ListBrandingDropsItemReleasesFromJSONTyped(json, false);
}

export function ListBrandingDropsItemReleasesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemReleases {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'state': json['state'],
    'releaseAt': json['releaseAt'],
    'listings': json['listings'],
    'published': json['published'],
    'publishing': json['publishing'],
    'failed': json['failed'],
    'delisted': json['delisted'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'retryable': json['retryable'],
  };
}

export function ListBrandingDropsItemReleasesToJSON(value?: ListBrandingDropsItemReleases | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'state': value.state,
    'releaseAt': value.releaseAt,
    'listings': value.listings,
    'published': value.published,
    'publishing': value.publishing,
    'failed': value.failed,
    'delisted': value.delisted,
    'error': value.error,
    'retryable': value.retryable,
  };
}

