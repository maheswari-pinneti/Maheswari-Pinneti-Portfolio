<?php
/**
 * Plugin Name: Maheswari 3D Portfolio (React + TypeScript)
 * Plugin URI: https://github.com/maheswari-pinneti/Maheswari-Pinneti-Portfolio
 * Description: Production-ready 3D Developer Profile and Portfolio powered by React, TypeScript, and WordPress REST API with dynamic Admin Settings.
 * Version: 1.0.0
 * Author: Maheswari Pinneti
 * Author URI: https://linkedin.com/in/maheswari-pinneti
 * Text Domain: maheswari-3d-portfolio
 * License: MIT
 */

if (!defined('ABSPATH')) {
    exit; // Prevent direct access
}

class Maheswari_3D_Portfolio {

    const VERSION = '1.0.0';
    const OPTION_KEY = 'maheswari_3d_portfolio_settings';

    public function __construct() {
        // Core Hooks
        add_action('init', [$this, 'register_portfolio_cpt']);
        add_action('init', [$this, 'register_gutenberg_block']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
        add_action('add_meta_boxes', [$this, 'add_project_meta_boxes']);
        add_action('save_post_portfolio_project', [$this, 'save_project_meta']);
        
        // Admin Settings
        add_action('admin_menu', [$this, 'register_admin_menu']);
        add_action('admin_init', [$this, 'register_settings']);

        // Frontend Presentation
        add_shortcode('maheswari_3d_profile', [$this, 'render_shortcode']);
        add_action('wp_enqueue_scripts', [$this, 'enqueue_assets']);
    }

    /**
     * Get plugin settings with default fallbacks
     */
    public function get_settings() {
        $defaults = [
            'name'            => 'Maheswari Pinneti',
            'title'           => 'Frontend & WordPress Developer',
            'status'          => 'Available for Frontend & WordPress Roles',
            'location'        => 'Bengaluru, Karnataka, India',
            'email'           => 'pinnetimaheswari17@gmail.com',
            'linkedin'        => 'https://linkedin.com/in/maheswari-pinneti',
            'github'          => 'https://github.com/maheswari-pinneti',
            'bio'             => 'Frontend & WordPress Developer specializing in React.js, TypeScript, Custom Gutenberg Blocks, and Headless CMS architectures.',
            'max_tilt'        => 18,
            'enable_canvas'   => 1,
            'stat_rbac'       => 5,
            'stat_specialty'  => 'React + WP',
            'stat_responsive' => '100%'
        ];

        $saved = get_option(self::OPTION_KEY, []);
        return wp_parse_args($saved, $defaults);
    }

    /**
     * 1. Register Custom Post Type for Portfolio Projects
     */
    public function register_portfolio_cpt() {
        $labels = [
            'name'               => _x('Portfolio Projects', 'Post Type General Name', 'maheswari-3d-portfolio'),
            'singular_name'      => _x('Portfolio Project', 'Post Type Singular Name', 'maheswari-3d-portfolio'),
            'menu_name'          => __('Portfolio', 'maheswari-3d-portfolio'),
            'add_new'            => __('Add New Project', 'maheswari-3d-portfolio'),
            'add_new_item'       => __('Add New Portfolio Project', 'maheswari-3d-portfolio'),
            'edit_item'          => __('Edit Project', 'maheswari-3d-portfolio'),
            'new_item'           => __('New Project', 'maheswari-3d-portfolio'),
            'view_item'          => __('View Project', 'maheswari-3d-portfolio'),
            'search_items'       => __('Search Projects', 'maheswari-3d-portfolio'),
        ];

        $args = [
            'labels'             => $labels,
            'public'             => true,
            'publicly_queryable' => true,
            'show_ui'            => true,
            'show_in_menu'       => true,
            'query_var'          => true,
            'rewrite'            => ['slug' => 'portfolio-items'],
            'capability_type'    => 'post',
            'has_archive'        => true,
            'hierarchical'       => false,
            'menu_position'      => 21,
            'menu_icon'          => 'dashicons-portfolio',
            'supports'           => ['title', 'editor', 'thumbnail', 'excerpt'],
            'show_in_rest'       => true,
        ];

        register_post_type('portfolio_project', $args);
    }

    /**
     * Meta boxes for Project CPT
     */
    public function add_project_meta_boxes() {
        add_meta_box(
            'portfolio_project_details',
            __('Project Details (3D Portfolio)', 'maheswari-3d-portfolio'),
            [$this, 'render_project_meta_box'],
            'portfolio_project',
            'normal',
            'high'
        );
    }

    public function render_project_meta_box($post) {
        wp_nonce_field('portfolio_project_nonce_action', 'portfolio_project_nonce');
        $tags = get_post_meta($post->ID, '_project_tags', true);
        $link = get_post_meta($post->ID, '_project_link', true);
        $icon = get_post_meta($post->ID, '_project_icon', true) ?: '🚀';
        ?>
        <table class="form-table">
            <tr>
                <th><label for="project_tags"><?php _e('Tech Tags (comma-separated)', 'maheswari-3d-portfolio'); ?></label></th>
                <td><input type="text" id="project_tags" name="project_tags" value="<?php echo esc_attr($tags); ?>" class="regular-text" placeholder="React.js, TypeScript, WordPress" /></td>
            </tr>
            <tr>
                <th><label for="project_link"><?php _e('Project / Demo URL', 'maheswari-3d-portfolio'); ?></label></th>
                <td><input type="url" id="project_link" name="project_link" value="<?php echo esc_url($link); ?>" class="regular-text" /></td>
            </tr>
            <tr>
                <th><label for="project_icon"><?php _e('Display Emoji / Icon', 'maheswari-3d-portfolio'); ?></label></th>
                <td><input type="text" id="project_icon" name="project_icon" value="<?php echo esc_attr($icon); ?>" style="width: 80px;" /></td>
            </tr>
        </table>
        <?php
    }

    public function save_project_meta($post_id) {
        if (!isset($_POST['portfolio_project_nonce']) || !wp_verify_nonce($_POST['portfolio_project_nonce'], 'portfolio_project_nonce_action')) {
            return;
        }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
        if (!current_user_can('edit_post', $post_id)) return;

        if (isset($_POST['project_tags'])) {
            update_post_meta($post_id, '_project_tags', sanitize_text_field($_POST['project_tags']));
        }
        if (isset($_POST['project_link'])) {
            update_post_meta($post_id, '_project_link', esc_url_raw($_POST['project_link']));
        }
        if (isset($_POST['project_icon'])) {
            update_post_meta($post_id, '_project_icon', sanitize_text_field($_POST['project_icon']));
        }
    }

    /**
     * 2. Register Custom WordPress REST API Endpoint
     * GET /wp-json/maheswari/v1/profile
     */
    public function register_rest_routes() {
        register_rest_route('maheswari/v1', '/profile', [
            'methods'             => 'GET',
            'callback'            => [$this, 'get_profile_data'],
            'permission_callback' => '__return_true',
        ]);
    }

    /**
     * Returns structured profile payload matching TypeScript schema
     */
    public function get_profile_data() {
        $settings = $this->get_settings();

        // Query CPT projects
        $projects_query = new WP_Query([
            'post_type'      => 'portfolio_project',
            'posts_per_page' => 6,
            'post_status'    => 'publish',
        ]);

        $projects = [];
        if ($projects_query->have_posts()) {
            while ($projects_query->have_posts()) {
                $projects_query->the_post();
                $id = get_the_ID();
                $tags_meta = get_post_meta($id, '_project_tags', true);
                $link_meta = get_post_meta($id, '_project_link', true);
                $icon_meta = get_post_meta($id, '_project_icon', true) ?: '💼';

                $projects[] = [
                    'id'          => strval($id),
                    'title'       => get_the_title(),
                    'description' => get_the_excerpt() ?: wp_trim_words(get_the_content(), 25),
                    'tags'        => !empty($tags_meta) ? array_map('trim', explode(',', $tags_meta)) : ['React.js', 'TypeScript', 'WordPress'],
                    'icon'        => $icon_meta,
                    'projectUrl'  => $link_meta ?: get_permalink()
                ];
            }
            wp_reset_postdata();
        }

        // Default projects fallback
        if (empty($projects)) {
            $projects = [
                [
                    'id' => 'p1',
                    'title' => 'HR Analytics Dashboard',
                    'description' => 'Interactive Power BI dashboard analyzing employee attrition, workforce demographics, job satisfaction, and HR KPIs for data-driven decisions.',
                    'tags' => ['Power BI', 'DAX', 'Power Query', 'HR Analytics'],
                    'icon' => '📊',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/HR-Dashboard-Analytics'
                ],
                [
                    'id' => 'p2',
                    'title' => 'DeepFake Face Detection using LSTM',
                    'description' => 'Led a 3-member team to build an LSTM neural network model to detect synthetic facial manipulation and deepfake video sequences.',
                    'tags' => ['Python', 'LSTM', 'Deep Learning', 'Computer Vision'],
                    'icon' => '🛡️',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/DeepFake-Face-Detection-using-LSTM'
                ],
                [
                    'id' => 'p3',
                    'title' => 'CRM Web Application & Architecture',
                    'description' => 'Full-featured CRM application featuring lead tracking, client pipelines, communication timelines, and role-based workflows.',
                    'tags' => ['Salesforce', 'JavaScript', 'CRM', 'REST APIs'],
                    'icon' => '💼',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/CRM-WEB-APPLICATION'
                ],
                [
                    'id' => 'p4',
                    'title' => 'AI Career Coach Chatbot',
                    'description' => 'Intelligent conversational chatbot offering personalized career roadmaps, resume evaluations, and interview guidance.',
                    'tags' => ['Python', 'Generative AI', 'NLP', 'Streamlit'],
                    'icon' => '🤖',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/-AI-Career-Coach-Chatbot'
                ],
                [
                    'id' => 'p5',
                    'title' => 'Chest X-Ray Medical Classifier',
                    'description' => 'Deep learning convolutional network classifier to assist clinical screening from radiograph medical imaging.',
                    'tags' => ['Deep Learning', 'CNN', 'Computer Vision', 'Python'],
                    'icon' => '🩺',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/Chest-X-ray-Classifier'
                ],
                [
                    'id' => 'p6',
                    'title' => 'Workforce Analytics Dashboard',
                    'description' => 'Comprehensive operational dashboard monitoring workforce allocation, productivity tiers, and department efficiency.',
                    'tags' => ['Power BI', 'Analytics', 'Data Visualization', 'SQL'],
                    'icon' => '📈',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/WorkForce-Analytics-Dashboard-'
                ],
                [
                    'id' => 'p7',
                    'title' => 'Dynamic RBAC System',
                    'description' => 'Dynamic Role-Based Access Control engine handling granular permissions across Admin, HR, Manager, Team Lead, and Employee tiers.',
                    'tags' => ['React.js', 'TypeScript', 'Node.js', 'RBAC'],
                    'icon' => '🔐',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/dynamic-rbac-system'
                ],
                [
                    'id' => 'p8',
                    'title' => 'Doctor Appointment System',
                    'description' => 'Modern patient booking and clinical scheduling portal with doctor availability filters and calendar interfaces.',
                    'tags' => ['React.js', 'JavaScript', 'REST APIs', 'UI/UX'],
                    'icon' => '🏥',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/Doctor-Appointment-System'
                ],
                [
                    'id' => 'p9',
                    'title' => 'Mahi APIverse',
                    'description' => 'Centralized API ecosystem integrating heterogeneous REST endpoints with caching, validation, and error resilience.',
                    'tags' => ['REST APIs', 'Node.js', 'Express', 'Microservices'],
                    'icon' => '🌐',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/Mahi-APIverse'
                ],
                [
                    'id' => 'p10',
                    'title' => 'HashX 256-Bit Hashing Algorithm',
                    'description' => 'High-performance 256-bit hashing algorithm engineered for data integrity, checksums, and avalanche effect resistance.',
                    'tags' => ['Algorithms', 'Data Integrity', 'Hashing', 'Python'],
                    'icon' => '⚡',
                    'projectUrl' => 'https://github.com/maheswari-pinneti/HashX'
                ]
            ];
        }

        $payload = [
            'name'     => $settings['name'],
            'title'    => $settings['title'],
            'status'   => $settings['status'],
            'location' => $settings['location'],
            'bio'      => $settings['bio'],
            'stats'    => [
                'rbacTiers'  => intval($settings['stat_rbac']),
                'specialty'  => $settings['stat_specialty'],
                'responsive' => $settings['stat_responsive']
            ],
            'skills'   => [
                ['id' => '1', 'name' => 'React.js', 'category' => 'frontend', 'icon' => '⚛️', 'level' => 'Expert'],
                ['id' => '2', 'name' => 'TypeScript', 'category' => 'frontend', 'icon' => '📘', 'level' => 'Advanced'],
                ['id' => '3', 'name' => 'JavaScript (ES6+)', 'category' => 'frontend', 'icon' => '💛', 'level' => 'Advanced'],
                ['id' => '4', 'name' => 'Lightning Web Components', 'category' => 'salesforce', 'icon' => '⚡', 'level' => 'Advanced'],
                ['id' => '5', 'name' => 'Apex & Triggers', 'category' => 'salesforce', 'icon' => '☁️', 'level' => 'Advanced'],
                ['id' => '6', 'name' => 'SOQL & SOSL', 'category' => 'salesforce', 'icon' => '🔍', 'level' => 'Advanced'],
                ['id' => '7', 'name' => 'Python', 'category' => 'aiml', 'icon' => '🐍', 'level' => 'Advanced'],
                ['id' => '8', 'name' => 'LSTM & Deep Learning', 'category' => 'aiml', 'icon' => '🧠', 'level' => 'Advanced'],
                ['id' => '9', 'name' => 'Computer Vision / OpenCV', 'category' => 'aiml', 'icon' => '👁️', 'level' => 'Intermediate'],
                ['id' => '10', 'name' => 'Power BI Desktop', 'category' => 'powerbi', 'icon' => '📊', 'level' => 'Advanced'],
                ['id' => '11', 'name' => 'DAX Measures & Modeling', 'category' => 'powerbi', 'icon' => '📈', 'level' => 'Advanced'],
                ['id' => '12', 'name' => 'Power Query ETL', 'category' => 'powerbi', 'icon' => '🧹', 'level' => 'Advanced'],
                ['id' => '13', 'name' => 'Custom WP Themes', 'category' => 'wordpress', 'icon' => '🌐', 'level' => 'Advanced'],
                ['id' => '14', 'name' => 'Gutenberg React Blocks', 'category' => 'wordpress', 'icon' => '🧩', 'level' => 'Advanced'],
                ['id' => '15', 'name' => 'Headless WordPress', 'category' => 'wordpress', 'icon' => '🔌', 'level' => 'Advanced'],
                ['id' => '16', 'name' => 'Node.js & Express', 'category' => 'backend', 'icon' => '🟢', 'level' => 'Intermediate']
            ],
            'projects' => $projects
        ];

        return new WP_REST_Response($payload, 200);
    }

    /**
     * 3. Register Gutenberg Block
     */
    public function register_gutenberg_block() {
        if (function_exists('register_block_type') && file_exists(__DIR__ . '/block.json')) {
            register_block_type(__DIR__ . '/block.json', [
                'render_callback' => [$this, 'render_block_content']
            ]);
        }
    }

    public function render_block_content($attributes, $content) {
        $this->enqueue_assets();
        return '<div id="maheswari-3d-root" class="maheswari-portfolio-mount"></div>';
    }

    /**
     * 4. Shortcode: [maheswari_3d_profile]
     */
    public function render_shortcode($atts = []) {
        $this->enqueue_assets();
        return '<div id="maheswari-3d-root" class="maheswari-portfolio-mount"></div>';
    }

    /**
     * 5. Asset Enqueuing (Supports dist/ Vite build OR built plugin assets)
     */
    public function enqueue_assets() {
        $plugin_url  = plugin_dir_url(__FILE__);
        $plugin_path = plugin_dir_path(__FILE__);

        // Check if Vite production bundle exists
        $dist_js  = $plugin_path . '../dist/assets/main.js';
        $dist_css = $plugin_path . '../dist/assets/style.css';

        if (file_exists($dist_js) && file_exists($dist_css)) {
            $js_src  = $plugin_url . '../dist/assets/main.js';
            $css_src = $plugin_url . '../dist/assets/style.css';
        } else {
            // Use self-contained plugin asset bundle
            $js_src  = $plugin_url . 'assets/portfolio-3d.js';
            $css_src = $plugin_url . 'assets/portfolio-3d.css';
        }

        wp_enqueue_style('maheswari-3d-style', $css_src, [], self::VERSION);
        wp_enqueue_script('maheswari-3d-script', $js_src, [], self::VERSION, true);

        // Inject REST configuration and current server data for zero-latency load
        wp_localize_script('maheswari-3d-script', 'wpApiSettings', [
            'root'  => esc_url_raw(rest_url()),
            'nonce' => wp_create_nonce('wp_rest')
        ]);
        wp_localize_script('maheswari-3d-script', 'maheswariWPData', $this->get_profile_data()->get_data());
    }

    /**
     * 6. Admin Settings Page
     */
    public function register_admin_menu() {
        add_submenu_page(
            'options-general.php',
            __('3D Portfolio Settings', 'maheswari-3d-portfolio'),
            __('3D Portfolio', 'maheswari-3d-portfolio'),
            'manage_options',
            'maheswari-3d-portfolio',
            [$this, 'render_admin_settings_page']
        );
    }

    public function register_settings() {
        register_setting('maheswari_3d_settings_group', self::OPTION_KEY, [
            'sanitize_callback' => [$this, 'sanitize_settings']
        ]);
    }

    public function sanitize_settings($input) {
        $output = [];
        $output['name']            = sanitize_text_field($input['name'] ?? '');
        $output['title']           = sanitize_text_field($input['title'] ?? '');
        $output['status']          = sanitize_text_field($input['status'] ?? '');
        $output['location']        = sanitize_text_field($input['location'] ?? '');
        $output['email']           = sanitize_email($input['email'] ?? '');
        $output['linkedin']        = esc_url_raw($input['linkedin'] ?? '');
        $output['github']          = esc_url_raw($input['github'] ?? '');
        $output['bio']             = sanitize_textarea_field($input['bio'] ?? '');
        $output['stat_rbac']       = intval($input['stat_rbac'] ?? 5);
        $output['stat_specialty']  = sanitize_text_field($input['stat_specialty'] ?? 'React + WP');
        $output['stat_responsive'] = sanitize_text_field($input['stat_responsive'] ?? '100%');
        $output['max_tilt']        = intval($input['max_tilt'] ?? 18);
        return $output;
    }

    public function render_admin_settings_page() {
        $settings = $this->get_settings();
        ?>
        <div class="wrap">
            <h1><?php _e('3D Developer Profile Settings', 'maheswari-3d-portfolio'); ?></h1>
            <p><?php _e('Configure the profile details, stats, and 3D card settings displayed on your WordPress site.', 'maheswari-3d-portfolio'); ?></p>

            <div style="background: #fff; padding: 15px 20px; border-left: 4px solid #0073aa; margin-bottom: 20px; border-radius: 4px;">
                <strong><?php _e('Usage Shortcode:', 'maheswari-3d-portfolio'); ?></strong> 
                <code>[maheswari_3d_profile]</code> 
                <span style="margin-left: 15px; color: #666;"><?php _e('Or add the "3D Developer Profile" block in Gutenberg.', 'maheswari-3d-portfolio'); ?></span>
            </div>

            <form method="post" action="options.php">
                <?php
                settings_fields('maheswari_3d_settings_group');
                ?>
                <table class="form-table">
                    <tr>
                        <th scope="row"><label for="profile_name"><?php _e('Full Name', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="text" id="profile_name" name="<?php echo self::OPTION_KEY; ?>[name]" value="<?php echo esc_attr($settings['name']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="profile_title"><?php _e('Professional Title', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="text" id="profile_title" name="<?php echo self::OPTION_KEY; ?>[title]" value="<?php echo esc_attr($settings['title']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="profile_status"><?php _e('Status Badge', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="text" id="profile_status" name="<?php echo self::OPTION_KEY; ?>[status]" value="<?php echo esc_attr($settings['status']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="profile_location"><?php _e('Location', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="text" id="profile_location" name="<?php echo self::OPTION_KEY; ?>[location]" value="<?php echo esc_attr($settings['location']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="profile_email"><?php _e('Contact Email', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="email" id="profile_email" name="<?php echo self::OPTION_KEY; ?>[email]" value="<?php echo esc_attr($settings['email']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="profile_linkedin"><?php _e('LinkedIn URL', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="url" id="profile_linkedin" name="<?php echo self::OPTION_KEY; ?>[linkedin]" value="<?php echo esc_url($settings['linkedin']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="profile_github"><?php _e('GitHub URL', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="url" id="profile_github" name="<?php echo self::OPTION_KEY; ?>[github]" value="<?php echo esc_url($settings['github']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="profile_bio"><?php _e('Bio Overview', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><textarea id="profile_bio" name="<?php echo self::OPTION_KEY; ?>[bio]" rows="3" class="large-text"><?php echo esc_textarea($settings['bio']); ?></textarea></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="stat_rbac"><?php _e('RBAC Tiers (Stat #1)', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="number" id="stat_rbac" name="<?php echo self::OPTION_KEY; ?>[stat_rbac]" value="<?php echo esc_attr($settings['stat_rbac']); ?>" style="width: 80px;" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="stat_specialty"><?php _e('Specialty (Stat #2)', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="text" id="stat_specialty" name="<?php echo self::OPTION_KEY; ?>[stat_specialty]" value="<?php echo esc_attr($settings['stat_specialty']); ?>" class="regular-text" /></td>
                    </tr>
                    <tr>
                        <th scope="row"><label for="stat_responsive"><?php _e('Responsive (Stat #3)', 'maheswari-3d-portfolio'); ?></label></th>
                        <td><input type="text" id="stat_responsive" name="<?php echo self::OPTION_KEY; ?>[stat_responsive]" value="<?php echo esc_attr($settings['stat_responsive']); ?>" class="regular-text" /></td>
                    </tr>
                </table>
                <?php submit_button(); ?>
            </form>
        </div>
        <?php
    }
}

// Instantiate plugin
new Maheswari_3D_Portfolio();
