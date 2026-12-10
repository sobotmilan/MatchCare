package ba.etf.matchcare.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "assistant_profile")
@PrimaryKeyJoinColumn(name = "account_id")
public class AssistantProfile extends Account {

    @Column(columnDefinition = "TEXT")
    private String workExperience;

    @Column(nullable = false)
    private String verified;

    @Column(name= "open_to_work", nullable = false)
    private Boolean openToWork=true;

    public AssistantProfile() {
    }

    public String getWorkExperience() {
        return workExperience;
    }

    public void setWorkExperience(String workExperience) {
        this.workExperience = workExperience;
    }

    public String getVerified() {
        return verified;
    }

    public void setVerified(String verified) {
        this.verified = verified;
    }

    public Boolean getOpenToWork() {
        return openToWork;
    }

    public void setOpenToWork(Boolean openToWork) {
        this.openToWork = openToWork;
    }
}
