import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldConventionsItem {
  id: string;
  title: string;
  categorySlug?: string | null;
  startsAt: Date;
  endsAt: Date;
  status: string;
  entryModel: string;
  entryFeeCents?: number | null;
  revenueShareBps?: number | null;
  tableCount: number;
  /**
   * How many stands are taken. A count, never a roster — see the docblock.
   */
  exhibitorCount: number;
  /**
   * The room it is held in, so a card can link straight into it.
   */
  publicSlug?: string | null;
  /**
   * A full-page convention (a rented hall, booth tiers; spec WD4): sellers book a tier on its booth page.
   */
  tiered: boolean;
  /**
   * When the doors open for visitors: the start (or when the host takes it live, if sooner).
   */
  doorsOpenAt: Date;
  /**
   * For a signed-in viewer (doors.ts): when THEIR doors open (earlier with live_early_entry), and whether they are.
   */
  yourDoorsOpenAt?: string | null;
  doorsOpen?: boolean | null;
}

export function ListWorldConventionsItemFromJSON(json: any): ListWorldConventionsItem {
  return ListWorldConventionsItemFromJSONTyped(json, false);
}

export function ListWorldConventionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldConventionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
    'startsAt': (new Date(json['startsAt'])),
    'endsAt': (new Date(json['endsAt'])),
    'status': json['status'],
    'entryModel': json['entryModel'],
    'entryFeeCents': !exists(json, 'entryFeeCents') ? undefined : json['entryFeeCents'],
    'revenueShareBps': !exists(json, 'revenueShareBps') ? undefined : json['revenueShareBps'],
    'tableCount': json['tableCount'],
    'exhibitorCount': json['exhibitorCount'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
    'tiered': json['tiered'],
    'doorsOpenAt': (new Date(json['doorsOpenAt'])),
    'yourDoorsOpenAt': !exists(json, 'yourDoorsOpenAt') ? undefined : json['yourDoorsOpenAt'],
    'doorsOpen': !exists(json, 'doorsOpen') ? undefined : json['doorsOpen'],
  };
}

export function ListWorldConventionsItemToJSON(value?: ListWorldConventionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'categorySlug': value.categorySlug,
    'startsAt': (value.startsAt.toISOString()),
    'endsAt': (value.endsAt.toISOString()),
    'status': value.status,
    'entryModel': value.entryModel,
    'entryFeeCents': value.entryFeeCents,
    'revenueShareBps': value.revenueShareBps,
    'tableCount': value.tableCount,
    'exhibitorCount': value.exhibitorCount,
    'publicSlug': value.publicSlug,
    'tiered': value.tiered,
    'doorsOpenAt': (value.doorsOpenAt.toISOString()),
    'yourDoorsOpenAt': value.yourDoorsOpenAt,
    'doorsOpen': value.doorsOpen,
  };
}

