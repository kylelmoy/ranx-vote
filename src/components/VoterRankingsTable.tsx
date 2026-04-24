"use client";

import type { BallotOption, VoteResponse } from "@/lib/dbTypes";
import { Avatar, Column, Heading, HoverCard, Text } from "@once-ui-system/core";
import { useState } from "react";

interface VoterRankingsTableProps {
  /** Ballot options displayed as table rows, in ballot order. */
  options: BallotOption[];
  /**
   * All voter responses. Each response contains the voter's display name and
   * their `choices` array — an ordered list of optionIds where index 0 is the
   * voter's top pick.
   */
  responses: VoteResponse[];
}

/**
 * Displays a matrix of every voter's rankings across all ballot options.
 *
 * Rows are ballot options; columns are voters, headed by an Avatar showing the
 * voter's first initial. Hovering an Avatar reveals the full voter name.
 *
 * Each cell shows the rank that voter assigned to the row's option (1 = most
 * preferred). Hovering a rank number temporarily highlights every cell in the
 * table that shares that rank value. Clicking locks the selection; hovering
 * overrides it momentarily. Rank 1 is highlighted by default.
 */
export function VoterRankingsTable({ options, responses }: VoterRankingsTableProps) {
  const [selectedRank, setSelectedRank] = useState(1);
  const [hoveredRank, setHoveredRank] = useState<number | null>(null);
  const activeRank = hoveredRank ?? selectedRank;

  return (
    <Column gap="m" fillWidth marginTop="m">
      <Heading variant="heading-strong-l">All Votes</Heading>
      <Text variant="label-default-s">
        Each voter's ranking for every option, from most preferred (1) to least.
      </Text>
      <Column
        radius="l"
        background="surface"
        border="neutral-alpha-weak"
        padding="m"
        style={{ overflowX: "auto" }}
      >
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th
                style={{
                  padding: "8px 12px",
                  textAlign: "left",
                  position: "sticky",
                  left: 0,
                  background: "var(--neutral-background-medium)",
                  zIndex: 1,
                }}
              />
              {responses.map((response) => (
                <th
                  key={response.responseId || response.name}
                  style={{ padding: "8px 12px", textAlign: "center" }}
                >
                  <HoverCard
                    placement="top"
                    trigger={<Avatar value={response.name.charAt(0).toUpperCase()} size="m" />}
                  >
                    <Column padding="20" radius="l" background="page" border="neutral-alpha-weak">
                      <Text variant="body-default-s">{response.name}</Text>
                    </Column>
                  </HoverCard>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {options.map((option) => (
              <tr key={option.optionId}>
                <td
                  style={{
                    padding: "8px 12px",
                    position: "sticky",
                    left: 0,
                    background: "var(--neutral-background-medium)",
                    zIndex: 1,
                  }}
                >
                  <Text variant="body-default-m">{option.name}</Text>
                </td>
                {responses.map((response) => {
                  const rank = response.choices.indexOf(option.optionId ?? "") + 1;
                  const isActive = rank > 0 && rank === activeRank;
                  return (
                    <td
                      key={response.responseId || response.name}
                      onMouseEnter={rank > 0 ? () => setHoveredRank(rank) : undefined}
                      onMouseLeave={rank > 0 ? () => setHoveredRank(null) : undefined}
                      onClick={rank > 0 ? () => setSelectedRank(rank) : undefined}
                      onKeyDown={
                        rank > 0
                          ? (e) => {
                            if (e.key === "Enter" || e.key === " ") setSelectedRank(rank);
                          }
                          : undefined
                      }
                      tabIndex={rank > 0 ? 0 : undefined}
                      style={{
                        padding: "8px 12px",
                        textAlign: "center",
                        cursor: rank > 0 ? "pointer" : "default",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: isActive ? "var(--brand-background-strong)" : "transparent",
                          transition: "background-color 0.15s",
                        }}
                      >
                        <Text variant={isActive ? "body-strong-m" : "body-default-m"}>
                          {rank > 0 ? rank : "—"}
                        </Text>
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </Column>
    </Column>
  );
}
