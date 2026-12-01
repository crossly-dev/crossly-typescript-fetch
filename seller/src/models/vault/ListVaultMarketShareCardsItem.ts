import { exists } from '../../runtime.ts';
import { ListVaultMarketShareCardsItemAmounts, ListVaultMarketShareCardsItemAmountsFromJSON, ListVaultMarketShareCardsItemAmountsToJSON } from './ListVaultMarketShareCardsItemAmounts.ts';
import { ListVaultMarketShareCardsItemChange, ListVaultMarketShareCardsItemChangeFromJSON, ListVaultMarketShareCardsItemChangeToJSON } from './ListVaultMarketShareCardsItemChange.ts';
import { ListVaultMarketShareCardsItemLevel, ListVaultMarketShareCardsItemLevelFromJSON, ListVaultMarketShareCardsItemLevelToJSON } from './ListVaultMarketShareCardsItemLevel.ts';
import { ListVaultMarketShareCardsItemLinks, ListVaultMarketShareCardsItemLinksFromJSON, ListVaultMarketShareCardsItemLinksToJSON } from './ListVaultMarketShareCardsItemLinks.ts';
import { ListVaultMarketShareCardsItemMark, ListVaultMarketShareCardsItemMarkFromJSON, ListVaultMarketShareCardsItemMarkToJSON } from './ListVaultMarketShareCardsItemMark.ts';
import { ListVaultMarketShareCardsItemOwner, ListVaultMarketShareCardsItemOwnerFromJSON, ListVaultMarketShareCardsItemOwnerToJSON } from './ListVaultMarketShareCardsItemOwner.ts';
import { ListVaultMarketShareCardsItemPortfolio, ListVaultMarketShareCardsItemPortfolioFromJSON, ListVaultMarketShareCardsItemPortfolioToJSON } from './ListVaultMarketShareCardsItemPortfolio.ts';
export interface ListVaultMarketShareCardsItem {
	id: string;
	kind: ListVaultMarketShareCardsItemKindEnum;
	verified: boolean;
	createdAt: string;
	showAmounts: boolean;
	owner: ListVaultMarketShareCardsItemOwner;
	title: string;
	subtitle?: string | null;
	imageUrl?: string | null;
	bookKey?: string | null;
	indexSlug?: string | null;
	mark?: ListVaultMarketShareCardsItemMark | null;
	level?: ListVaultMarketShareCardsItemLevel | null;
	change: ListVaultMarketShareCardsItemChange;
	amounts?: ListVaultMarketShareCardsItemAmounts | null;
	portfolio?: ListVaultMarketShareCardsItemPortfolio | null;
	links: ListVaultMarketShareCardsItemLinks;
}
export enum ListVaultMarketShareCardsItemKindEnum {
	Position = 'position',
	Unit = 'unit',
	Portfolio = 'portfolio',
	Index = 'index'
}
export function ListVaultMarketShareCardsItemFromJSON(json: any): ListVaultMarketShareCardsItem {
	return ListVaultMarketShareCardsItemFromJSONTyped(json, false);
}
export function ListVaultMarketShareCardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareCardsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'verified': json['verified'],
		'createdAt': json['createdAt'],
		'showAmounts': json['showAmounts'],
		'owner': ListVaultMarketShareCardsItemOwnerFromJSON(json['owner']),
		'title': json['title'],
		'subtitle': json['subtitle'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'indexSlug': json['indexSlug'] ?? undefined,
		'mark': !exists(json, 'mark') ? undefined : ListVaultMarketShareCardsItemMarkFromJSON(json['mark']),
		'level': !exists(json, 'level') ? undefined : ListVaultMarketShareCardsItemLevelFromJSON(json['level']),
		'change': ListVaultMarketShareCardsItemChangeFromJSON(json['change']),
		'amounts': !exists(json, 'amounts') ? undefined : ListVaultMarketShareCardsItemAmountsFromJSON(json['amounts']),
		'portfolio': !exists(json, 'portfolio') ? undefined : ListVaultMarketShareCardsItemPortfolioFromJSON(json['portfolio']),
		'links': ListVaultMarketShareCardsItemLinksFromJSON(json['links']),
	};
}
export function ListVaultMarketShareCardsItemToJSON(value?: ListVaultMarketShareCardsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'verified': value.verified,
		'createdAt': value.createdAt,
		'showAmounts': value.showAmounts,
		'owner': ListVaultMarketShareCardsItemOwnerToJSON(value.owner),
		'title': value.title,
		'subtitle': value.subtitle,
		'imageUrl': value.imageUrl,
		'bookKey': value.bookKey,
		'indexSlug': value.indexSlug,
		'mark': ListVaultMarketShareCardsItemMarkToJSON(value.mark),
		'level': ListVaultMarketShareCardsItemLevelToJSON(value.level),
		'change': ListVaultMarketShareCardsItemChangeToJSON(value.change),
		'amounts': ListVaultMarketShareCardsItemAmountsToJSON(value.amounts),
		'portfolio': ListVaultMarketShareCardsItemPortfolioToJSON(value.portfolio),
		'links': ListVaultMarketShareCardsItemLinksToJSON(value.links),
	};
}
