import { useToggle } from "@/components/hooks/useToggle";
import { useState } from "react";
import { EventTicket } from "@/types/event";
import CreateTicketModal from "./CreateTicketModal";
import TicketsList from "./TicketsList";
import ButtonForm from "@/components/reusableComponents/Button";
import Plus from "@/components/icons/Events/Plus";
import { useIsDesktop } from "@/components/hooks/useIsDesktop";
import ButtonStepper from "../ButtonStepper";

export default function CreateTicket({
  eventId,
}: {
  eventId: string | undefined;
}) {
  const [modalIsOpen, toggleModal] = useToggle(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingTicket, setEditingTicket] = useState<EventTicket | null>(null);
  const [ticketsCount, setTicketsCount] = useState(0);
  const isDesktop = useIsDesktop();

  const handleTicketCreated = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const handleEdit = (ticket: EventTicket) => {
    setEditingTicket(ticket);
    toggleModal();
  };

  const handleCloseModal = () => {
    setEditingTicket(null);
    toggleModal();
  };

  const handleCreateClick = () => {
    setEditingTicket(null);
    toggleModal();
  };

  return (
    <div>
      {!isDesktop && ticketsCount > 0 && (
        <div className="pb-6 flex border-b border-dashed mx-4 border-border-Primary">
          <ButtonForm
            icon={<Plus />}
            type="primary"
            text="ایجاد بلیت"
            onClick={handleCreateClick}
            className="w-full flex items-center justify-center gap-1.5 !p-2"
          />
        </div>
      )}
      <TicketsList
        key={refreshKey}
        eventID={eventId || ""}
        onCreate={handleCreateClick}
        onEdit={handleEdit}
        onTicketsLoaded={(count) => setTicketsCount(count)}
        // onTicketDeleted={() => {}}
      />
      <CreateTicketModal
        modalIsOpen={modalIsOpen}
        toggleModal={handleCloseModal}
        eventId={eventId}
        editingTicket={editingTicket}
        onTicketCreated={handleTicketCreated}
      />
      {isDesktop && ticketsCount > 0 && (
        <div className="m-8 mb-14 flex justify-end border-t border-dashed border-border-Primary pt-6 ">
          <ButtonForm
            icon={<Plus />}
            type="primary"
            text="ایجاد بلیت"
            onClick={handleCreateClick}
            className="flex items-center gap-1"
          />
        </div>
      )}
      <ButtonStepper disabledNext={ticketsCount <= 0} />
    </div>
  );
}
