import React, { useState } from 'react';
import {
  ClockCircleOutlined,
  CommentOutlined,
  FolderOutlined,
  InfoCircleOutlined,
  LoadingOutlined,
} from '@ant-design/icons';
import { Input, Radio, RadioChangeEvent } from 'antd';
import type { ProjectOption } from '../../utils/useProjectSearch';
import './TidyCard.css';

export type TidyCardSelection =
  | { destination: 'projects'; projectKey?: string; newProjectName?: string }
  | { destination: 'temporary-chats' }
  | { destination: 'other-conversations' };

interface TidyCardProps {
  isSearching: boolean;
  projects: ProjectOption[];
  selection: TidyCardSelection | null;
  onSelectionChange: (selection: TidyCardSelection) => void;
}

const TidyCard: React.FC<TidyCardProps> = ({
  isSearching,
  projects,
  selection,
  onSelectionChange,
}) => {
  const [newProjectName, setNewProjectName] = useState('');
  const selectedDestination = selection?.destination ?? null;
  const selectedProject =
    selection?.destination === 'projects'
      ? selection.projectKey ??
        (selection.newProjectName !== undefined ? 'new-project' : null)
      : null;

  const handleDestinationChange = (event: RadioChangeEvent) => {
    const destination = event.target.value;
    if (
      destination === 'projects' ||
      destination === 'temporary-chats' ||
      destination === 'other-conversations'
    ) {
      onSelectionChange({ destination });
    }
  };

  const handleProjectChange = (event: RadioChangeEvent) => {
    if (event.target.value === 'new-project') {
      onSelectionChange({
        destination: 'projects',
        newProjectName: newProjectName.trim(),
      });
      return;
    }

    onSelectionChange({
      destination: 'projects',
      projectKey: event.target.value,
    });
  };

  const selectNewProject = () => {
    onSelectionChange({
      destination: 'projects',
      newProjectName: newProjectName.trim(),
    });
  };

  return (
    <section
      aria-labelledby="tidy-card-title"
      className="tidy-card"
    >
      <h2 className="tidy-card-title" id="tidy-card-title">
        Chat destination
      </h2>
      <p className="tidy-card-description">
        Choose a destination to keep your workspace organized.
      </p>
      <div className="tidy-card-content">
        <Radio.Group
          aria-label="Chat destination"
          className="tidy-card-options"
          onChange={handleDestinationChange}
          value={selectedDestination}
        >
          <div className="tidy-card-option">
            <Radio value="projects">
              <span className="tidy-card-option-label">
                <FolderOutlined aria-hidden="true" />
                Projects
              </span>
            </Radio>
            <Radio.Group
              aria-label="Project"
              className="tidy-card-project-options"
              onChange={handleProjectChange}
              value={selectedProject}
            >
              {isSearching ? (
                <div
                  className="tidy-card-project-status"
                  role="status"
                >
                  <LoadingOutlined aria-hidden="true" spin />
                  <span>Checking projects for your new chat</span>
                </div>
              ) : projects.length === 0 ? (
                <div className="tidy-card-project-status" role="status">
                  <InfoCircleOutlined aria-hidden="true" />
                  <span>We couldn't find a matching project</span>
                </div>
              ) : (
                projects.map((project) => (
                  <Radio key={project.key} value={project.key}>
                    {project.label}
                  </Radio>
                ))
              )}
              <div className="tidy-card-new-project">
                <Radio aria-label="New project" value="new-project" />
                <Input
                  aria-label="New project name"
                  className="tidy-card-new-project-input"
                  onChange={(event) => {
                    const name = event.target.value;
                    setNewProjectName(name);
                    onSelectionChange({
                      destination: 'projects',
                      newProjectName: name.trim(),
                    });
                  }}
                  onFocus={selectNewProject}
                  placeholder="New project"
                  value={newProjectName}
                />
              </div>
            </Radio.Group>
          </div>
          <div className="tidy-card-option">
            <Radio value="temporary-chats">
              <span className="tidy-card-option-label">
                <ClockCircleOutlined aria-hidden="true" />
                Temporary chats
              </span>
            </Radio>
            <p className="tidy-card-option-description">
              Short-lived conversations that don't need a permanent home
            </p>
          </div>
          <div className="tidy-card-option">
            <Radio value="other-conversations">
              <span className="tidy-card-option-label">
                <CommentOutlined aria-hidden="true" />
                Other conversations
              </span>
            </Radio>
            <p className="tidy-card-option-description">
              General threads &amp; uncategorized discussions
            </p>
          </div>
        </Radio.Group>
      </div>
    </section>
  );
};

export default TidyCard;
