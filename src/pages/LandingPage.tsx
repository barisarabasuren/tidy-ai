import React, { useEffect, useRef, useState } from 'react';
import { Button, Input } from 'antd';
import { ArrowUpOutlined, FolderAddOutlined } from '@ant-design/icons';
import TidyCard from '../components/TidyCard/TidyCard';
import type { TidyCardSelection } from '../components/TidyCard/TidyCard';
import type { MockMenuItems } from '../mock/menuItems';
import useProjectSearch from '../utils/useProjectSearch';
import './LandingPage.css';

const PROJECT_SEARCH_DELAY_MS = 3000;

interface LandingPageProps {
  items: MockMenuItems;
  onCreateChat: (
    userPrompt: string,
    selection: TidyCardSelection | null,
  ) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ items, onCreateChat }) => {
  const [message, setMessage] = useState('');
  const [longText, setLongText] = useState(false);
  const [isTidyEnabled, setIsTidyEnabled] = useState(false);
  const [isProjectSearchLoading, setIsProjectSearchLoading] = useState(false);
  const [destinationSelection, setDestinationSelection] =
    useState<TidyCardSelection | null>(null);
  const showTidyCard = isTidyEnabled && message.length > 0;
  const matchingProjects = useProjectSearch(message, items);
  const canSend = message.trim().length > 0;
  const projectSearchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasManualNonProjectSelection = useRef(false);
  const hasValidTidyDestination =
    destinationSelection !== null &&
    (destinationSelection.destination !== 'projects' ||
      Boolean(destinationSelection.projectKey) ||
      Boolean(destinationSelection.newProjectName?.trim()));
  const canCreateChat =
    canSend &&
    (!isTidyEnabled ||
      (!isProjectSearchLoading && hasValidTidyDestination));

  useEffect(() => {
    if (!showTidyCard || isProjectSearchLoading) {
      return;
    }

    if (destinationSelection?.destination === 'projects') {
      if (
        !destinationSelection.projectKey ||
        matchingProjects.some(
          (project) => project.key === destinationSelection.projectKey,
        )
      ) {
        return;
      }
    } else if (hasManualNonProjectSelection.current) {
      return;
    }

    if (matchingProjects.length > 0) {
      setDestinationSelection({
        destination: 'projects',
        projectKey: matchingProjects[0].key,
      });
    } else if (destinationSelection?.destination !== 'other-conversations') {
      setDestinationSelection({ destination: 'other-conversations' });
    }
  }, [
    destinationSelection,
    isProjectSearchLoading,
    matchingProjects,
    showTidyCard,
  ]);

  useEffect(
    () => () => {
      if (projectSearchTimer.current !== null) {
        clearTimeout(projectSearchTimer.current);
      }
    },
    [],
  );

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const nextMessage = event.target.value;
    setMessage(nextMessage);
    setLongText(nextMessage.length >= 5);
    setDestinationSelection((selection) => {
      if (
        selection?.destination === 'projects' &&
        (nextMessage.length === 0 ||
          (!selection.projectKey && selection.newProjectName === undefined))
      ) {
        return null;
      }
      return selection;
    });

    if (projectSearchTimer.current !== null) {
      clearTimeout(projectSearchTimer.current);
    }

    if (nextMessage.length === 0) {
      setIsProjectSearchLoading(false);
      projectSearchTimer.current = null;
      return;
    }

    setIsProjectSearchLoading(true);
    projectSearchTimer.current = setTimeout(() => {
      setIsProjectSearchLoading(false);
      projectSearchTimer.current = null;
    }, PROJECT_SEARCH_DELAY_MS);
  };

  const handleTidyToggle = () => {
    setIsTidyEnabled((enabled) => !enabled);
    hasManualNonProjectSelection.current = false;
    setDestinationSelection(null);
  };

  const handleSelectionChange = (selection: TidyCardSelection) => {
    hasManualNonProjectSelection.current = selection.destination !== 'projects';
    setDestinationSelection(selection);
  };

  const handleSend = () => {
    if (!canCreateChat) {
      return;
    }

    onCreateChat(
      message.trim(),
      isTidyEnabled ? destinationSelection : null,
    );
  };

  return (
    <main className="landing-view">
      <div
        className={`landing-content${
          showTidyCard ? ' is-tidy-enabled' : ''
        }`}
      >
        {!showTidyCard && (
          <>
            <div className="landing-mascot">
              <img
                src={`${process.env.PUBLIC_URL}/assets/racoon_mascot.png`}
                alt="Tidy AI mascot"
              />
            </div>
            <h1 className="landing-title">
              Start a thread, Tidy AI keeps it in the right place
            </h1>
          </>
        )}
        {showTidyCard && (
          <TidyCard
            isSearching={isProjectSearchLoading}
            projects={matchingProjects}
            selection={destinationSelection}
            onSelectionChange={handleSelectionChange}
          />
        )}
        <div
          className={`prompt-box${longText ? ' long-text' : ''}${
            showTidyCard ? ' has-tidy-card' : ''
          }`}
        >
          <Input.TextArea
            aria-label="Message Tidy AI"
            autoSize={{ minRows: 1, maxRows: 4 }}
            className="prompt-input"
            onChange={handleChange}
            placeholder="Ask Tidy AI"
            size="large"
            value={message}
            wrap={longText ? 'soft' : 'off'}
          />
          <div className="prompt-actions">
            <Button
              aria-pressed={isTidyEnabled}
              className={`keep-tidy-button${
                isTidyEnabled ? ' is-selected' : ''
              }`}
              ghost
              icon={<FolderAddOutlined />}
              onClick={handleTidyToggle}
              size="small"
              type="default"
            >
              Keep it tidy
            </Button>
            <Button
              aria-label="Send message"
              className="send-button"
              disabled={!canCreateChat}
              icon={<ArrowUpOutlined />}
              onClick={handleSend}
              shape="circle"
              size="small"
              type="default"
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default LandingPage;
