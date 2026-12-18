import type { ThumbnailLayout } from '@/lib/categories'
import { cn } from '@/lib/utils'

type CategoryThumbnailProps = {
  layout: ThumbnailLayout
  className?: string
}

export function CategoryThumbnail({ layout, className }: CategoryThumbnailProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'flex aspect-4/3 w-full flex-col gap-1.5 overflow-hidden rounded-lg border border-border bg-background p-2 shadow-xs',
        className,
      )}
    >
      {layout === 'informative' && <InformativeLayout />}
      {layout === 'restaurant' && <RestaurantLayout />}
      {layout === 'profile' && <ProfileLayout />}
      {layout === 'lodging' && <LodgingLayout />}
      {layout === 'campaign' && <CampaignLayout />}
    </div>
  )
}

function InformativeLayout() {
  return (
    <>
      <div className="h-2 w-1/3 rounded-full bg-foreground/25" />
      <div className="h-7 w-full rounded bg-foreground/10" />
      <div className="h-1.5 w-4/5 rounded-full bg-foreground/20" />
      <div className="h-1.5 w-3/5 rounded-full bg-foreground/20" />
      <div className="mt-auto flex gap-1.5">
        <div className="h-3 w-1/2 rounded bg-primary" />
        <div className="h-3 w-1/3 rounded border border-primary" />
      </div>
    </>
  )
}

function RestaurantLayout() {
  return (
    <>
      <div className="h-2 w-1/3 rounded-full bg-foreground/25" />
      <div className="grid grid-cols-3 gap-1">
        <div className="h-7 rounded bg-foreground/10" />
        <div className="h-7 rounded bg-foreground/10" />
        <div className="h-7 rounded bg-foreground/10" />
      </div>
      <div className="h-1.5 w-4/5 rounded-full bg-foreground/20" />
      <div className="mt-auto h-3 w-1/2 rounded bg-primary" />
    </>
  )
}

function ProfileLayout() {
  return (
    <>
      <div className="flex items-center gap-2">
        <div className="size-7 shrink-0 rounded-full bg-primary/60" />
        <div className="flex flex-1 flex-col gap-1">
          <div className="h-1.5 w-3/4 rounded-full bg-foreground/25" />
          <div className="h-1.5 w-1/2 rounded-full bg-foreground/15" />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="h-3.5 rounded bg-foreground/10" />
        <div className="h-3.5 rounded bg-foreground/10" />
        <div className="h-3.5 rounded bg-foreground/10" />
      </div>
      <div className="mt-auto h-3 w-2/3 rounded bg-primary" />
    </>
  )
}

function LodgingLayout() {
  return (
    <>
      <div className="h-2 w-1/3 rounded-full bg-foreground/25" />
      <div className="h-10 rounded bg-primary/25" />
      <div className="grid grid-cols-2 gap-1">
        <div className="h-5 rounded bg-foreground/10" />
        <div className="h-5 rounded bg-foreground/10" />
      </div>
      <div className="mt-auto flex gap-1.5">
        <div className="h-3 w-1/2 rounded bg-primary" />
        <div className="h-3 w-1/2 rounded bg-foreground/20" />
      </div>
    </>
  )
}

function CampaignLayout() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-1.5">
      <div className="h-1.5 w-1/4 rounded-full bg-primary/60" />
      <div className="h-5 w-4/5 rounded bg-foreground/25" />
      <div className="h-1.5 w-3/5 rounded-full bg-foreground/15" />
      <div className="mt-1 h-3.5 w-1/2 rounded-full bg-primary" />
    </div>
  )
}
