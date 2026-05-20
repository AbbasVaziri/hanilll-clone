import Image from "next/image";
import { Button } from "@/components/ui/button";
import EditIconCompanion from "@/components/icons/EditIconCompanion";
import TrashIcon from "@/components/icons/TrashIcon";

export function CompanionCard({ companion, onEdit, onDelete, disabled }: any) {
  return (
    <div className="flex gap-3 p-3 border rounded-lg h-16">
      {companion.logo ? (
        <Image
          src={companion.logo}
          alt={companion.name}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
      ) : (
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
          <span className="text-gray-500 text-sm">
            {companion.name.charAt(0)}
          </span>
        </div>
      )}

      <div className="flex-1">
        <p className="font-medium text-sm">{companion.name}</p>
        {companion.link && (
          <p className="text-xs text-muted-foreground truncate">
            {companion.link}
          </p>
        )}
      </div>

      <Button
        className="border border-[#0FA3B3] bg-white hover:bg-white"
        onClick={() => onEdit(companion)}
      >
        <EditIconCompanion />
      </Button>
      <Button
        className="border border-[#FF4D4F] bg-white hover:bg-white"
        onClick={() => onDelete(companion._id)}
        disabled={disabled}
      >
        <TrashIcon />
      </Button>
    </div>
  );
}
