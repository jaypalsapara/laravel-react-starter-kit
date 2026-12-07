import { Link } from '@inertiajs/react';
import { Fragment } from 'react';
import {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

// Breadcrumbs config
const TAIL_ITEMS_LIMIT = 2; // Minimum is 1

export function Breadcrumbs({
    breadcrumbs,
}: {
    breadcrumbs: BreadcrumbItemType[];
}) {
    if (breadcrumbs.length === 0) return null;

    const isTruncated = breadcrumbs.length - 1 > TAIL_ITEMS_LIMIT;

    const first = breadcrumbs[0];

    const hidden = isTruncated
        ? breadcrumbs.slice(1, TAIL_ITEMS_LIMIT * -1)
        : [];

    const tail: BreadcrumbItemType[] = isTruncated
        ? breadcrumbs.slice(TAIL_ITEMS_LIMIT * -1)
        : breadcrumbs.slice(1);

    return (
        <>
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbListItem
                        item={first}
                        isLast={breadcrumbs.length === 1}
                    />
                    {isTruncated && (
                        <>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <DropdownMenu>
                                    <DropdownMenuTrigger
                                        render={
                                            <Button
                                                size="icon-sm"
                                                variant="ghost"
                                            />
                                        }
                                    >
                                        <BreadcrumbEllipsis />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="start">
                                        <DropdownMenuGroup>
                                            {hidden.map((item, index) => (
                                                <DropdownMenuItem
                                                    key={`${item.title}-${index}`}
                                                    render={
                                                        <Link
                                                            href={item.href}
                                                        />
                                                    }
                                                >
                                                    {item.title}
                                                </DropdownMenuItem>
                                            ))}
                                        </DropdownMenuGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </BreadcrumbItem>
                        </>
                    )}
                    {tail.map((item, index) => {
                        const isLast = index === tail.length - 1;

                        return (
                            <Fragment key={`${item.title}-${index}`}>
                                <BreadcrumbSeparator />
                                <BreadcrumbListItem
                                    item={item}
                                    isLast={isLast}
                                />
                            </Fragment>
                        );
                    })}
                </BreadcrumbList>
            </Breadcrumb>
        </>
    );
}

function BreadcrumbListItem({
    item,
    isLast,
}: {
    isLast: boolean;
    item: BreadcrumbItemType;
}) {
    return (
        <BreadcrumbItem>
            {isLast ? (
                <BreadcrumbPage>{item.title}</BreadcrumbPage>
            ) : (
                <BreadcrumbLink render={<Link href={item.href} />}>
                    {item.title}
                </BreadcrumbLink>
            )}
        </BreadcrumbItem>
    );
}
