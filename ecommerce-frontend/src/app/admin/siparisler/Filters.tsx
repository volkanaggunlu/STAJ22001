"use client";
import { useCallback } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Checkbox } from "@/components/ui/checkbox";

export default function Filters({
  initialShowOnlyNotes,
  initialShowOnlyPending,
  initialShowOnlyGiftee,
  initialShowOnlyCouponed
}: {
  initialShowOnlyNotes: boolean;
  initialShowOnlyPending: boolean;
  initialShowOnlyGiftee: boolean;
  initialShowOnlyCouponed: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams);
      params.set(name, value);
      return params.toString();
    },
    [searchParams]
  );

  const handleShowOnlyNotes = () => {
    const param = searchParams.get('note')
    let newValue;

    if (param === "true") {
      newValue = false
    } else {
      newValue = true
    }

    router.push(`${pathname}?${createQueryString('note', newValue.toString())}`);
  };

  const handleShowOnlyPending = () => {
    const param = searchParams.get('pending')
    let newValue;

    if (param === "true") {
      newValue = false
    } else {
      newValue = true
    }

    router.push(`${pathname}?${createQueryString('pending', newValue.toString())}`);
  };

  const handleShowOnlyGiftee = () => {
    const param = searchParams.get('giftee')
    let newValue;

    if (param === "true") {
      newValue = false
    } else {
      newValue = true
    }

    router.push(`${pathname}?${createQueryString('giftee', newValue.toString())}`);
  }


  const handleShowOnlyCouponed = () => {
    const param = searchParams.get('couponed')
    let newValue;

    if (param === "true") {
      newValue = false
    } else {
      newValue = true
    }

    router.push(`${pathname}?${createQueryString('couponed', newValue.toString())}`);
  }

  return (
    <div className="flex flex-col mb-4 gap-2">
      <div className="flex items-center space-x-2">
        <Checkbox
          id="note-filter"
          checked={searchParams.get('note') === 'true'}
          onCheckedChange={handleShowOnlyNotes}
        />
        <label
          htmlFor="note-filter"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Sadece not içerenleri göster.
        </label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="pending-filter"
          checked={searchParams.get('pending') === 'true'}
          onCheckedChange={handleShowOnlyPending}
        />
        <label
          htmlFor="pending-filter"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Sadece ödeme beklenenleri göster.
        </label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="giftee-filter"
          checked={searchParams.get('giftee') === 'true'}
          onCheckedChange={handleShowOnlyGiftee}
        />
        <label
          htmlFor="giftee-filter"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Sadece hediyeleri göster.
        </label>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="couponed-filter"
          checked={searchParams.get('couponed') === 'true'}
          onCheckedChange={handleShowOnlyCouponed}
        />
        <label
          htmlFor="couponed-filter"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Sadece kuponluları göster.
        </label>
      </div>
    </div>
  );
}

