import { RouteInfo } from '../vertical-menu/vertical-menu.metadata';

export const HROUTES: RouteInfo[] = [
    {
      path: '/page',
      title: 'Page',
      icon: 'ft-home',
      class: '',
      badge: '',
      badgeClass: '',
      isExternalLink: false,
      submenu: []
    },
  
    // ✅ Procurement Module
    {
      path: '',
      title: 'Procurement Module',
      icon: 'ft-briefcase module-icon',
      class: 'has-subclass',
      badge: '',
      badgeClass: '',
      isExternalLink: false,
      submenu: [
        {
          path: '/page/sample-inspection-request-sir',
          title: 'Sample Inspection Request',
          icon: 'ft-file',
          class: '',
          badge: '',
          badgeClass: '',
          isExternalLink: false,
          submenu: []
        },
        {
          path: '/page/incomming-inspection-form',
          title: 'Incoming Inspection Form',
          icon: 'ft-check-square',
          class: '',
          badge: '',
          badgeClass: '',
          isExternalLink: false,
          submenu: []
        },
        {
          path: '/page/defective-material',
          title: 'Defective Material Report',
          icon: 'ft-alert-triangle',
          class: '',
          badge: '',
          badgeClass: '',
          isExternalLink: false,
          submenu: []
        }
      ]
    },
  
    // ✅ Production Module
    {
      path: '',
      title: 'Production - QC Module',
      icon: 'ft-layers module-icon',
      class: 'has-subclassin',
      badge: '',
      badgeClass: '',
      isExternalLink: false,
      submenu: [
        {
          path: '/page/preform-inspection',
          title: 'Half-Hourly Preform Inspection',
          icon: 'ft-clock',
          class: '',
          badge: '',
          badgeClass: '',
          isExternalLink: false,
          submenu: []
        },
        {
          path: '/page/other-inspections',
          title: 'Other Inspection Forms',
          icon: 'ft-list',
          class: '',
          badge: '',
          badgeClass: '',
          isExternalLink: false,
          submenu: []
        }
      ]
    },
  
    // ✅ Sales Module
    {
      path: '',
      title: 'Sales - QC Module',
      icon: 'ft-trending-up module-icon',
      class: 'has-subclass',
      badge: '',
      badgeClass: '',
      isExternalLink: false,
      submenu: [
        {
          path: '/page/coc',
          title: 'Certificate of Compliance (COC)',
          icon: 'ft-award',
          class: '',
          badge: '',
          badgeClass: '',
          isExternalLink: false,
          submenu: []
        },
        {
          path: '/page/sales-return',
          title: 'Sales Return Inspection Form',
          icon: 'ft-refresh-ccw',
          class: '',
          badge: '',
          badgeClass: '',
          isExternalLink: false,
          submenu: []
        }
      ]
    }
  ];
