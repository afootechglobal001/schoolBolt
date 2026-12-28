<script>
    function writeCbtSidebarItems() {
        document.write(`
            <div class="nav-div active-li" title="Dashboard" id="dashboard"
                onclick="_getActivePage({page:'dashboard', divid:'dashboard'});">
                <i class="bi-speedometer2"></i>
                <span>Dashboard</span>
            </div>
        `);

        document.write(`
            <div class="nav-div" title="Set CBT Exam" id="setupClassPage"
                onclick="_getActivePage({page:'setupClassPage', divid:'setupClassPage'});">
                <i class="bi bi-file-earmark-plus-fill"></i>
                <span>Setup Class</span>
            </div>
        `);

        if (userRoles?.canActivateOrDeActivateCbt) {
            document.write(`
                <div class="nav-div" title="Activate Class" id="activateExamPage"
                    onclick="_getActivePage({page:'activateExamPage', divid:'activateExamPage'});">
                    <i class="bi bi-camera-video-fill"></i>
                    <span>Activate Class</span>
                </div>
            `);
        }
    }
</script>

<div class="side-nav-div animated fadeInLeft">
    <div class="div-in">
        <div class="logo-div">
            <img src="<?php echo $websiteUrl ?>/all-images/images/logo.png" alt="<?php echo $appName ?> logo" />
        </div>

        <div class="nav-wrapper">
            <div class="nav-back-div">
                <div class="title-wrapper">
                    <div class="title-div">
                        <h3>Main</h3>
                    </div>

                    <div class="nav-container">
                        <script> writeCbtSidebarItems();</script>
                    </div>
                </div>
            </div>

            <div class="nav-back-div">
                <div class="title-wrapper">
                    <div class="title-div">
                        <h3>System Configuration</h3>
                    </div>

                    <div class="nav-container">
                        <div class="nav-div setting-nav-div" title="Log-Out" onclick="_confirmLogOut();">
                            <i class="bi bi-box-arrow-right"></i>
                            <span>Log-Out</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>