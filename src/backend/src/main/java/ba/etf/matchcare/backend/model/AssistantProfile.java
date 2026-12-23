package ba.etf.matchcare.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "assistant_profile")
@PrimaryKeyJoinColumn(name = "user_account_id")
public class AssistantProfile extends User {

    @Column(name = "work_exp", columnDefinition = "TEXT")
    private String workExperience;

    @Column(nullable = false)
    private Boolean verified = false;

    @Column(name = "open_to_work", nullable = false)
    private Boolean openToWork = true;

    public AssistantProfile() {
    }

    public String getWorkExperience() {
        return workExperience;
    }

    public void setWorkExperience(String workExperience) {
        this.workExperience = workExperience;
    }

    public Boolean getVerified() {
        return verified;
    }

    public void setVerified(Boolean verified) {
        this.verified = verified;
    }

    public Boolean getOpenToWork() {
        return openToWork;
    }

    public void setOpenToWork(Boolean openToWork) {
        this.openToWork = openToWork;
    }
}
