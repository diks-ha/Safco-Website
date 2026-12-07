"use client";
import { StatusBadge } from "@/components/StatusBadge";
import { SectionCard } from "@/components/SectionCard";
import { useState } from "react";
import { QueryInterface } from "@/helper/interface";
import {
  useGetQueriesQuery,
  usePatchQueriesMutation,
} from "@/redux/api/queriesApi";

export default function Page() {
  const { data: queries, isLoading, isError } = useGetQueriesQuery();
  const [patchQueries] = usePatchQueriesMutation();

  const [selectedQuery, setSelectedQuery] = useState<QueryInterface | null>(
    null,
  );

  const [tempPriority, setTempPriority] = useState<QueryInterface["priority"] | null>(null);

  const [tempContacted, setTempContacted] = useState<boolean | null>(null);

  const handleContacted = (status: boolean) => {
    setTempContacted(status);
  };

  const handlePriorityChange = (newPriority: QueryInterface["priority"]) => {
    setTempPriority(newPriority);
  };

  const handleUpdate = async () => {
    if (!selectedQuery) return;

    const nextPayload: Partial<QueryInterface> = {
      _id: selectedQuery._id ?? "",
      priority: tempPriority ?? selectedQuery.priority,
      contacted: tempContacted ?? selectedQuery.contacted ?? null,
    };

    if (selectedQuery._id) {
      await patchQueries(nextPayload).unwrap();
    }

    setSelectedQuery(null);
    setTempPriority(null);
    setTempContacted(null);
  };

  const openModal = (query: QueryInterface) => {
    setSelectedQuery(query);
    setTempPriority(null);
    setTempContacted(null);
  };

  const handleRowClick = (
    event: React.MouseEvent<HTMLTableRowElement>,
    query: QueryInterface,
  ) => {
    const target = event.target as HTMLElement;

    if (target.closest("button, input, label, select, textarea, a")) {
      return;
    }

    openModal(query);
  };

  const closeModal = () => {
    setSelectedQuery(null);
    setTempPriority(null);
    setTempContacted(null);
  };

  return (
    <div className="page-stack">
      <SectionCard
        description="Buyer requirements can be reviewed on their own tab."
        title="Buyer queries"
      >
        <div className="table-wrapper">
          <table className="product-table">
            <thead>
              <tr>
                <th>Brand</th>
                <th>Requirement</th>
                <th>Timeline</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {queries?.map((query: QueryInterface) => (
                <tr
                  key={query._id}
                  onClick={(event) => handleRowClick(event, query)}
                  className="clickable-row"
                >
                  <td>{query.company}</td>

                  <td>{query.message}</td>

                  <td>{query.timeline}</td>

                  <td>
                    <StatusBadge status={query.priority} />
                  </td>

                  <td>
                    {query.contacted === true ? (
                      <span className="status-badge is-green">Contacted</span>
                    ) : query.contacted === false ? (
                      <span className="status-badge is-orange">
                        Not Contacted
                      </span>
                    ) : (
                      <span className="status-badge">Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {selectedQuery && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={closeModal}
        >
          <div
            className="modal-panel"
            role="dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-panel__header">
              <div>
                <p className="page-eyebrow">Query Details</p>

                <h3>{selectedQuery.company}</h3>
              </div>

              <button
                className="ghost-button"
                onClick={closeModal}
                type="button"
              >
                Close
              </button>
            </div>

            <div className="query-detail">
              {selectedQuery.name ||
              selectedQuery.email ||
              selectedQuery.phone ? (
                <div className="detail-row">
                  <span>Contact</span>

                  <p>
                    {selectedQuery.name || selectedQuery.company}

                    {selectedQuery.email ? (
                      <>
                        <br />
                        {selectedQuery.email}
                      </>
                    ) : null}

                    {selectedQuery.phone ? (
                      <>
                        <br />
                        {selectedQuery.phone}
                      </>
                    ) : null}
                  </p>
                </div>
              ) : null}

              <div className="detail-row">
                <span>Requirement</span>

                <p style={{ whiteSpace: "pre-wrap" }}>
                  {selectedQuery.message}
                </p>
              </div>

              <div className="detail-row">
                <span>Timeline</span>

                <p>{selectedQuery.timeline}</p>
              </div>

              <div className="detail-row">
                <span>Priority</span>

                <select
                  value={tempPriority ?? selectedQuery.priority}
                  onChange={(e) =>
                    handlePriorityChange(e.target.value as QueryInterface["priority"])
                  }
                  className="priority-select"
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                  <option value="New">New</option>
                </select>
              </div>

              <div className="detail-row">
                <span>Contact Status</span>

                <div className="contact-buttons">
                  <button
                    className={`contact-btn ${
                      tempContacted === false ? "active red" : ""
                    }`}
                    onClick={() => handleContacted(false)}
                    type="button"
                  >
                    Not Contacted
                  </button>

                  <button
                    className={`contact-btn ${
                      tempContacted === true ? "active green" : ""
                    }`}
                    onClick={() => handleContacted(true)}
                    type="button"
                  >
                    Contacted
                  </button>
                </div>
              </div>
            </div>

            <div className="modal-panel__actions">
              <button
                className="ghost-button"
                onClick={closeModal}
                type="button"
              >
                Cancel
              </button>

              <button
                className="primary-button"
                onClick={handleUpdate}
                type="button"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
